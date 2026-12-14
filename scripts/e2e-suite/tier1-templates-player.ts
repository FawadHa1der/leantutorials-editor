import assert from "node:assert/strict";
import type { Locator, Page } from "playwright-core";
import {
  ensureStagePlayerPlaying,
  findShippedTemplateStep,
  openStudio,
  pauseStagePlayerIfPlaying,
  stepStagePlayerToIndex,
  waitForVersoProseReady,
} from "./browser.js";
import { PERSONA_IDS, TEMPLATE_TEST_IDS } from "./contracts.js";
import type {
  AnalogyWorldTemplateId,
  E2ETestCase,
  E2ETestContext,
  PersonaId,
  StudioCatalogEntry,
  StudioStepSpec,
  TemplateId,
} from "./types.js";

function stripInlineMarkdownAndNormalize(value: string): string {
  return value
    .replace(/\*\*`([^`]+)`\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function snapshotContainerState(root: Locator): Promise<string> {
  return await root.evaluate((el) => {
    const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    const active = Array.from(
      el.querySelectorAll(
        ".is-active, .is-selected, .is-powered, .is-missing, .is-fit, .is-bonk, .is-unlocked, .is-inserted, .is-bypass, .is-happy, [aria-pressed='true'], [aria-selected='true']",
      ),
    )
      .map((n) => `${n.tagName}:${n.className}:${(n.textContent ?? "").trim()}`)
      .join("|");
    const svgAttrs = Array.from(
      el.querySelectorAll("svg [transform], svg [style], svg [data-state]"),
    )
      .map(
        (n) =>
          `${n.tagName}:${n.getAttribute("transform") ?? ""}:${n.getAttribute("style") ?? ""}:${n.getAttribute("data-state") ?? ""}`,
      )
      .join("|");
    return `${text} ## ${active} ## ${svgAttrs}`;
  });
}

async function verifyInteractiveWorldTemplate(
  ctx: E2ETestContext,
  template: AnalogyWorldTemplateId,
  testLabel: string,
  preferredPredicate?: (
    step: StudioStepSpec,
    entry: StudioCatalogEntry,
    persona: PersonaId,
  ) => boolean,
): Promise<void> {
  const catalog = await ctx.getStudioCatalog("hub");
  const match =
    (preferredPredicate
      ? findShippedTemplateStep(catalog, template, {
          predicate: preferredPredicate,
        })
      : null) ?? findShippedTemplateStep(catalog, template);
  assert.ok(
    match,
    `No shipped concept uses new SVG world template "${template}" in built site catalog (${catalog.length} concepts inspected)`,
  );

  const testId = TEMPLATE_TEST_IDS[template];
  await ctx.withPage({ site: "hub" }, async (session) => {
    await openStudio(session.page, session.baseUrl, {
      id: match.entry.id,
      persona: match.persona,
    });
    await stepStagePlayerToIndex(session.page, match.stepIndex);

    const worldRoot = session.page.locator(`[data-testid='${testId}']`).first();
    await worldRoot.waitFor({ state: "visible", timeout: 10_000 });

    const svgCount = await worldRoot.locator("svg").count();
    assert.ok(
      svgCount >= 1,
      `Expected >= 1 inline <svg> inside [data-testid='${testId}'] (${match.entry.id}/${match.persona}), got ${svgCount}`,
    );

    const svgBox = await worldRoot.locator("svg").first().boundingBox();
    assert.ok(
      svgBox && svgBox.width >= 20 && svgBox.height >= 20,
      `Expected visible non-empty inline <svg> inside [data-testid='${testId}'], got box=${JSON.stringify(svgBox)}`,
    );

    const imgCount = await worldRoot.locator("img").count();
    assert.equal(
      imgCount,
      0,
      `Expected zero external <img> assets inside [data-testid='${testId}'], found ${imgCount}`,
    );

    const controls = worldRoot.locator("button, [role='button']");
    const controlCount = await controls.count();
    assert.ok(
      controlCount >= 1,
      `Expected >= 1 interactive button inside [data-testid='${testId}'] (${match.entry.id}/${match.persona}), got ${controlCount}`,
    );

    const states = new Set<string>();
    states.add(await snapshotContainerState(worldRoot));
    let clickedCount = 0;
    for (let i = 0; i < controlCount && clickedCount < 5; i++) {
      const btn = controls.nth(i);
      if ((await btn.isVisible()) && (await btn.isEnabled())) {
        await btn.click();
        clickedCount++;
        states.add(await snapshotContainerState(worldRoot));
      }
    }

    assert.ok(
      clickedCount >= 1,
      `Expected >= 1 visible enabled interactive control inside [data-testid='${testId}'] (${match.entry.id}/${match.persona}), found 0 enabled of ${controlCount}`,
    );
    assert.ok(
      states.size >= 2,
      `Expected clicking interactive controls inside [data-testid='${testId}'] (${match.entry.id}/${match.persona}) to visibly update state, but DOM state did not change across ${clickedCount} enabled control(s)`,
    );
    session.assertZeroErrors(testLabel);
  });
}

async function openMatchedTemplateStep(
  page: Page,
  baseUrl: string,
  entry: StudioCatalogEntry,
  persona: PersonaId,
  stepIndex: number,
): Promise<void> {
  await openStudio(page, baseUrl, { id: entry.id, persona });
  await stepStagePlayerToIndex(page, stepIndex);
}

export const TIER1_TEMPLATES_PLAYER_TESTS: readonly E2ETestCase[] = [
  // ── F06: Real-Life AnalogyFrame Banner, Micro-Bridge & Step Badges (5) ──
  {
    id: "T1-F06-01",
    tier: 1,
    features: ["F06"],
    title: "Built site scenes render AnalogyFrame banner with real-life world title and 1-line setting",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      let found: { id: string; persona: PersonaId; world: string; setting: string } | null = null;
      for (const entry of catalog) {
        for (const persona of PERSONA_IDS) {
          const analogy = entry.variants[persona]?.analogy;
          if (analogy?.world && analogy.setting) {
            found = {
              id: entry.id,
              persona,
              world: analogy.world,
              setting: analogy.setting,
            };
            break;
          }
        }
        if (found) break;
      }

      assert.ok(
        found,
        `0 of ${catalog.length} shipped concepts in built site define analogy.world + analogy.setting`,
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: found!.id,
          persona: found!.persona,
        });
        await pauseStagePlayerIfPlaying(session.page);

        const frame = session.page.locator("[data-testid='lad-analogy-frame']").first();
        await frame.waitFor({ state: "visible", timeout: 5_000 });
        const text = stripInlineMarkdownAndNormalize(
          (await frame.textContent()) ?? "",
        );
        const expectedWorld = stripInlineMarkdownAndNormalize(found!.world);
        const expectedSetting = stripInlineMarkdownAndNormalize(found!.setting);
        assert.ok(
          text.includes(expectedWorld),
          `AnalogyFrame did not display world "${expectedWorld}"; got: ${text}`,
        );
        assert.ok(
          text.includes(expectedSetting),
          `AnalogyFrame did not display setting "${expectedSetting}"; got: ${text}`,
        );
        session.assertZeroErrors("T1-F06-01");
      });
    },
  },
  {
    id: "T1-F06-02",
    tier: 1,
    features: ["F06"],
    title: "AnalogyFrame renders inline SVG world emblem icon (zero external <img>) when analogy.icon is populated",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      let found: { id: string; persona: PersonaId; icon: string } | null = null;
      for (const entry of catalog) {
        for (const persona of PERSONA_IDS) {
          const analogy = entry.variants[persona]?.analogy;
          if (analogy?.world && analogy.icon) {
            found = { id: entry.id, persona, icon: analogy.icon };
            break;
          }
        }
        if (found) break;
      }

      assert.ok(
        found,
        `0 of ${catalog.length} shipped concepts in built site populate analogy.icon`,
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: found!.id,
          persona: found!.persona,
        });
        await pauseStagePlayerIfPlaying(session.page);

        const frame = session.page.locator("[data-testid='lad-analogy-frame']").first();
        await frame.waitFor({ state: "visible", timeout: 5_000 });
        const svg = frame.locator("svg").first();
        await svg.waitFor({ state: "visible", timeout: 5_000 });
        const box = await svg.boundingBox();
        assert.ok(
          box && box.width > 0 && box.height > 0,
          `Expected non-zero inline <svg> emblem inside lad-analogy-frame for icon="${found!.icon}"`,
        );
        assert.equal(
          await frame.locator("img").count(),
          0,
          "AnalogyFrame must use inline SVG only (zero <img> tags)",
        );
        session.assertZeroErrors("T1-F06-02");
      });
    },
  },
  {
    id: "T1-F06-03",
    tier: 1,
    features: ["F06"],
    title: "AnalogyFrame micro-bridge renders Real Life ↔ Lean mapping chips on beginner persona",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      let found: { id: string; realLife: string; inLean: string } | null = null;
      for (const entry of catalog) {
        const bridge = entry.variants.beginner?.analogy?.bridge;
        if (bridge && bridge.length >= 1 && bridge[0]?.realLife && bridge[0]?.inLean) {
          found = {
            id: entry.id,
            realLife: bridge[0].realLife,
            inLean: bridge[0].inLean,
          };
          break;
        }
      }

      assert.ok(
        found,
        `0 of ${catalog.length} shipped concepts populate beginner analogy.bridge items`,
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: found!.id,
          persona: "beginner",
        });
        await pauseStagePlayerIfPlaying(session.page);

        const frame = session.page.locator("[data-testid='lad-analogy-frame']").first();
        await frame.waitFor({ state: "visible", timeout: 5_000 });
        const text = stripInlineMarkdownAndNormalize(
          (await frame.textContent()) ?? "",
        );
        const expectedRealLife = stripInlineMarkdownAndNormalize(found!.realLife);
        const expectedInLean = stripInlineMarkdownAndNormalize(found!.inLean);
        assert.ok(
          text.includes(expectedRealLife) &&
            text.includes(expectedInLean) &&
            text.includes("↔"),
          `Expected Beginner AnalogyFrame bridge chip containing "${expectedRealLife} ↔ ${expectedInLean}", got: ${text}`,
        );
        session.assertZeroErrors("T1-F06-03");
      });
    },
  },
  {
    id: "T1-F06-04",
    tier: 1,
    features: ["F06"],
    title: "AnalogyFrame micro-bridge renders 3-way Real Life ↔ Lean ↔ Familiar mapping on non-beginner personas",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const nonBeginners: readonly PersonaId[] = ["oop", "fp", "prover"];
      let found: {
        id: string;
        persona: PersonaId;
        realLife: string;
        inLean: string;
        familiar: string;
      } | null = null;

      for (const entry of catalog) {
        for (const persona of nonBeginners) {
          const bridge = entry.variants[persona]?.analogy?.bridge;
          const item = bridge?.find(
            (b) => Boolean(b.realLife && b.inLean && b.familiar),
          );
          if (item && item.familiar) {
            found = {
              id: entry.id,
              persona,
              realLife: item.realLife,
              inLean: item.inLean,
              familiar: item.familiar,
            };
            break;
          }
        }
        if (found) break;
      }

      assert.ok(
        found,
        `0 of ${catalog.length} shipped concepts populate non-beginner analogy.bridge[].familiar`,
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: found!.id,
          persona: found!.persona,
        });
        await pauseStagePlayerIfPlaying(session.page);

        const frame = session.page.locator("[data-testid='lad-analogy-frame']").first();
        await frame.waitFor({ state: "visible", timeout: 5_000 });
        const text = stripInlineMarkdownAndNormalize(
          (await frame.textContent()) ?? "",
        );
        const expectedRealLife = stripInlineMarkdownAndNormalize(found!.realLife);
        const expectedInLean = stripInlineMarkdownAndNormalize(found!.inLean);
        const expectedFamiliar = stripInlineMarkdownAndNormalize(found!.familiar);
        assert.ok(
          text.includes(expectedRealLife) &&
            text.includes(expectedInLean) &&
            text.includes(expectedFamiliar) &&
            text.includes("↔"),
          `Expected 3-way bridge containing "${expectedRealLife} ↔ ${expectedInLean} ↔ ${expectedFamiliar}" on ${found!.id}/${found!.persona}, got: ${text}`,
        );
        session.assertZeroErrors("T1-F06-04");
      });
    },
  },
  {
    id: "T1-F06-05",
    tier: 1,
    features: ["F06"],
    title: "SceneStepSchema.stepBadge renders and updates cleanly across Step 1 → Step 2 → Step 3",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      let found: {
        id: string;
        persona: PersonaId;
        badges: [string, string, string];
      } | null = null;

      for (const entry of catalog) {
        for (const persona of PERSONA_IDS) {
          const steps = entry.variants[persona]?.steps;
          if (!steps || steps.length < 3) continue;
          const b0 = steps[0]?.stepBadge;
          const b1 = steps[1]?.stepBadge;
          const b2 = steps[2]?.stepBadge;
          if (b0 && b1 && b2 && new Set([b0, b1, b2]).size >= 2) {
            found = { id: entry.id, persona, badges: [b0, b1, b2] };
            break;
          }
        }
        if (found) break;
      }

      assert.ok(
        found,
        `0 of ${catalog.length} shipped concepts define stepBadge across Steps 1-3`,
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: found!.id,
          persona: found!.persona,
        });
        await stepStagePlayerToIndex(session.page, 0);

        const badge = session.page.locator("[data-testid='lad-step-badge']").first();
        await badge.waitFor({ state: "visible", timeout: 5_000 });
        assert.equal(
          stripInlineMarkdownAndNormalize((await badge.textContent()) ?? ""),
          stripInlineMarkdownAndNormalize(found!.badges[0]),
          "Step 1 stepBadge mismatch",
        );

        await session.page.locator("[data-testid='lad-next-step']").click();
        assert.equal(
          stripInlineMarkdownAndNormalize((await badge.textContent()) ?? ""),
          stripInlineMarkdownAndNormalize(found!.badges[1]),
          "Step 2 stepBadge mismatch after advancing",
        );

        await session.page.locator("[data-testid='lad-next-step']").click();
        assert.equal(
          stripInlineMarkdownAndNormalize((await badge.textContent()) ?? ""),
          stripInlineMarkdownAndNormalize(found!.badges[2]),
          "Step 3 stepBadge mismatch after advancing",
        );
        session.assertZeroErrors("T1-F06-05");
      });
    },
  },

  // ── F07: 6 New Illustrated Interactive SVG Worlds (5) ───────────────────
  {
    id: "T1-F07-01",
    tier: 1,
    features: ["F07"],
    title: "balance-scale (lad-balance-scale) renders inline SVG and step buttons update tilt/expressions/stamp",
    async run(ctx) {
      await verifyInteractiveWorldTemplate(
        ctx,
        "balance-scale",
        "T1-F07-01",
        (step) =>
          Array.isArray(step.visual.steps) && step.visual.steps.length >= 2,
      );
    },
  },
  {
    id: "T1-F07-02",
    tier: 1,
    features: ["F07"],
    title: "vending-machine (lad-vending-machine) renders inline SVG and slot buttons dispense distinct outputs",
    async run(ctx) {
      await verifyInteractiveWorldTemplate(
        ctx,
        "vending-machine",
        "T1-F07-02",
        (step) =>
          Array.isArray(step.visual.slots) && step.visual.slots.length >= 2,
      );
    },
  },
  {
    id: "T1-F07-03",
    tier: 1,
    features: ["F07"],
    title: "bouncer-gate (lad-bouncer-gate) renders inline SVG and clicking passing vs rejected visitors updates verdict/reason visibly",
    async run(ctx) {
      interface BouncerVisitorSpec {
        name?: string;
        badge?: string;
        pass?: boolean;
        verdict?: string;
        reason?: string;
      }
      const getVisitors = (step: StudioStepSpec): BouncerVisitorSpec[] =>
        Array.isArray(step.visual.visitors)
          ? (step.visual.visitors as BouncerVisitorSpec[])
          : [];

      const findDistinctVerdictPair = (
        visitors: BouncerVisitorSpec[],
      ): {
        passVisitor: BouncerVisitorSpec;
        rejectVisitor: BouncerVisitorSpec;
      } | null => {
        const passing = visitors.filter((v) => v.pass === true);
        const rejecting = visitors.filter((v) => v.pass === false);
        for (const p of passing) {
          const pVerdict = stripInlineMarkdownAndNormalize(p.verdict ?? "");
          if (!pVerdict) continue;
          for (const r of rejecting) {
            const rVerdict = stripInlineMarkdownAndNormalize(r.verdict ?? "");
            if (rVerdict && pVerdict !== rVerdict) {
              return { passVisitor: p, rejectVisitor: r };
            }
          }
        }
        return null;
      };

      const catalog = await ctx.getStudioCatalog("hub");
      const match =
        findShippedTemplateStep(catalog, "bouncer-gate", {
          predicate: (step) =>
            findDistinctVerdictPair(getVisitors(step)) !== null,
        }) ??
        findShippedTemplateStep(catalog, "bouncer-gate", {
          predicate: (step) => {
            const visitors = getVisitors(step);
            return (
              visitors.some((v) => v.pass === true) &&
              visitors.some((v) => v.pass === false)
            );
          },
        });
      assert.ok(
        match,
        `No shipped bouncer-gate step with both pass=true and pass=false visitors found in built site catalog (${catalog.length} concepts inspected)`,
      );

      const visitors = getVisitors(match.step);
      const distinctPair = findDistinctVerdictPair(visitors);
      const passVisitor =
        distinctPair?.passVisitor ?? visitors.find((v) => v.pass === true)!;
      const rejectVisitor =
        distinctPair?.rejectVisitor ?? visitors.find((v) => v.pass === false)!;
      const passIndex = visitors.indexOf(passVisitor);
      const rejectIndex = visitors.indexOf(rejectVisitor);
      const testId = TEMPLATE_TEST_IDS["bouncer-gate"];

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          match.entry,
          match.persona,
          match.stepIndex,
        );

        const gateRoot = session.page.locator(`[data-testid='${testId}']`).first();
        await gateRoot.waitFor({ state: "visible", timeout: 10_000 });

        const svgCount = await gateRoot.locator("svg").count();
        assert.ok(
          svgCount >= 1,
          `Expected >= 1 inline <svg> inside [data-testid='${testId}'] (${match.entry.id}/${match.persona}), got ${svgCount}`,
        );
        const svgBox = await gateRoot.locator("svg").first().boundingBox();
        assert.ok(
          svgBox && svgBox.width >= 20 && svgBox.height >= 20,
          `Expected visible non-empty inline <svg> inside [data-testid='${testId}'], got box=${JSON.stringify(svgBox)}`,
        );
        assert.equal(
          await gateRoot.locator("img").count(),
          0,
          `Expected zero external <img> assets inside [data-testid='${testId}']`,
        );

        const controls = gateRoot.locator("button, [role='button']");
        const controlCount = await controls.count();
        assert.ok(
          controlCount >= 2,
          `Expected >= 2 visitor buttons inside [data-testid='${testId}'] (${match.entry.id}/${match.persona}), got ${controlCount}`,
        );

        const getButtonText = async (idx: number): Promise<string> =>
          stripInlineMarkdownAndNormalize(
            (await controls.nth(idx).textContent()) ?? "",
          );

        const isUsable = async (
          idx: number,
          excludeIdx?: number,
        ): Promise<boolean> => {
          if (idx < 0 || idx >= controlCount || idx === excludeIdx) return false;
          const btn = controls.nth(idx);
          return (await btn.isVisible()) && (await btn.isEnabled());
        };

        const resolveVisitorButton = async (
          visitor: BouncerVisitorSpec,
          fallbackIdx: number,
          excludeIdx?: number,
        ): Promise<{ index: number; locator: Locator }> => {
          const nameNorm = stripInlineMarkdownAndNormalize(visitor.name ?? "");
          const badgeNorm = stripInlineMarkdownAndNormalize(visitor.badge ?? "");

          const isExactMatch = (btnText: string): boolean => {
            if (
              badgeNorm &&
              (btnText === `${nameNorm}${badgeNorm}` ||
                btnText === `${nameNorm} ${badgeNorm}`)
            ) {
              return true;
            }
            return Boolean(nameNorm && btnText === nameNorm);
          };

          const isNameAndBadgeMatch = (btnText: string): boolean =>
            Boolean(
              nameNorm &&
                btnText.includes(nameNorm) &&
                (!badgeNorm || btnText.includes(badgeNorm)),
            );

          // Priority 1: Direct positional candidate matching exact name/badge
          if (await isUsable(fallbackIdx, excludeIdx)) {
            const btnText = await getButtonText(fallbackIdx);
            if (isExactMatch(btnText)) {
              return { index: fallbackIdx, locator: controls.nth(fallbackIdx) };
            }
          }

          // Priority 2: Exact combined match across all controls (skipping excludeIdx)
          for (let i = 0; i < controlCount; i++) {
            if (!(await isUsable(i, excludeIdx))) continue;
            const btnText = await getButtonText(i);
            if (isExactMatch(btnText)) {
              return { index: i, locator: controls.nth(i) };
            }
          }

          // Priority 3: Direct positional candidate matching both nameNorm and badgeNorm
          if (await isUsable(fallbackIdx, excludeIdx)) {
            const btnText = await getButtonText(fallbackIdx);
            if (isNameAndBadgeMatch(btnText)) {
              return { index: fallbackIdx, locator: controls.nth(fallbackIdx) };
            }
          }

          // Priority 4: Both nameNorm AND badgeNorm substring match across all controls (NEVER badgeNorm alone)
          for (let i = 0; i < controlCount; i++) {
            if (!(await isUsable(i, excludeIdx))) continue;
            const btnText = await getButtonText(i);
            if (isNameAndBadgeMatch(btnText)) {
              return { index: i, locator: controls.nth(i) };
            }
          }

          // Priority 5: Positional fallbackIdx if usable (never colliding with excludeIdx)
          if (await isUsable(fallbackIdx, excludeIdx)) {
            return { index: fallbackIdx, locator: controls.nth(fallbackIdx) };
          }

          assert.fail(
            `Could not resolve distinct visible/enabled visitor button for "${visitor.name ?? fallbackIdx}" (badge="${visitor.badge ?? ""}", fallbackIdx=${fallbackIdx}, excludeIdx=${excludeIdx ?? "none"}, controlCount=${controlCount})`,
          );
        };

        const passBtn = await resolveVisitorButton(passVisitor, passIndex);
        const rejectBtn = await resolveVisitorButton(
          rejectVisitor,
          rejectIndex,
          passBtn.index,
        );
        assert.notEqual(
          passBtn.index,
          rejectBtn.index,
          `Expected passing visitor ("${passVisitor.name ?? passIndex}") and rejected visitor ("${rejectVisitor.name ?? rejectIndex}") to resolve to distinct buttons, both resolved to index ${passBtn.index}`,
        );

        const expectedPassVerdict = stripInlineMarkdownAndNormalize(
          passVisitor.verdict ?? "",
        );
        const expectedRejectVerdict = stripInlineMarkdownAndNormalize(
          rejectVisitor.verdict ?? "",
        );
        assert.ok(
          expectedPassVerdict.length > 0 && expectedRejectVerdict.length > 0,
          `Expected passing ("${passVisitor.name ?? passIndex}") and rejected ("${rejectVisitor.name ?? rejectIndex}") visitors to declare non-empty verdicts`,
        );
        assert.notEqual(
          expectedPassVerdict,
          expectedRejectVerdict,
          `Expected passing and rejected visitors to declare distinct verdicts, got "${expectedPassVerdict}" for both`,
        );

        assert.ok(
          (await passBtn.locator.isVisible()) && (await passBtn.locator.isEnabled()),
          `Passing visitor control ("${passVisitor.name ?? passIndex}") is not visible/enabled`,
        );
        await passBtn.locator.click();
        const passSnapshot = await snapshotContainerState(gateRoot);
        const passText = stripInlineMarkdownAndNormalize(
          (await gateRoot.textContent()) ?? "",
        );

        assert.ok(
          (await rejectBtn.locator.isVisible()) && (await rejectBtn.locator.isEnabled()),
          `Rejected visitor control ("${rejectVisitor.name ?? rejectIndex}") is not visible/enabled`,
        );
        await rejectBtn.locator.click();
        const rejectSnapshot = await snapshotContainerState(gateRoot);
        const rejectText = stripInlineMarkdownAndNormalize(
          (await gateRoot.textContent()) ?? "",
        );

        assert.notEqual(
          passSnapshot,
          rejectSnapshot,
          `Expected bouncer-gate rendered verdict/reason to visibly differ between passing visitor ("${passVisitor.name}") and rejected visitor ("${rejectVisitor.name}")`,
        );
        assert.ok(
          passText.includes(expectedPassVerdict),
          `Expected passing visitor verdict "${expectedPassVerdict}" in bouncer-gate, got: ${passText}`,
        );
        assert.ok(
          rejectText.includes(expectedRejectVerdict),
          `Expected rejected visitor verdict "${expectedRejectVerdict}" in bouncer-gate, got: ${rejectText}`,
        );
        if (!expectedPassVerdict.includes(expectedRejectVerdict)) {
          assert.ok(
            !passText.includes(expectedRejectVerdict),
            `Expected passing bouncer-gate view NOT to display rejected verdict "${expectedRejectVerdict}", got: ${passText}`,
          );
        }
        if (!expectedRejectVerdict.includes(expectedPassVerdict)) {
          assert.ok(
            !rejectText.includes(expectedPassVerdict),
            `Expected rejected bouncer-gate view NOT to display passing verdict "${expectedPassVerdict}", got: ${rejectText}`,
          );
        }
        if (
          passVisitor.reason &&
          rejectVisitor.reason &&
          stripInlineMarkdownAndNormalize(passVisitor.reason) !==
            stripInlineMarkdownAndNormalize(rejectVisitor.reason)
        ) {
          const expectedPassReason = stripInlineMarkdownAndNormalize(passVisitor.reason);
          const expectedRejectReason = stripInlineMarkdownAndNormalize(rejectVisitor.reason);
          assert.ok(
            passText.includes(expectedPassReason),
            `Expected passing visitor reason "${expectedPassReason}" in bouncer-gate`,
          );
          assert.ok(
            rejectText.includes(expectedRejectReason),
            `Expected rejected visitor reason "${expectedRejectReason}" in bouncer-gate`,
          );
        }
        session.assertZeroErrors("T1-F07-03");
      });
    },
  },
  {
    id: "T1-F07-04",
    tier: 1,
    features: ["F07"],
    title: "kitchen-assembly (lad-kitchen-assembly) renders inline SVG and interactive station controls respond",
    async run(ctx) {
      await verifyInteractiveWorldTemplate(
        ctx,
        "kitchen-assembly",
        "T1-F07-04",
        (step) =>
          (Array.isArray(step.visual.stations) &&
            step.visual.stations.length >= 2) ||
          Boolean(step.visual.comparison),
      );
    },
  },
  {
    id: "T1-F07-05",
    tier: 1,
    features: ["F07"],
    title: "real-world-ledger (lad-real-world-ledger) and scope-curtain (lad-scope-curtain) both render inline SVG and respond interactively",
    async run(ctx) {
      await verifyInteractiveWorldTemplate(
        ctx,
        "real-world-ledger",
        "T1-F07-05:ledger",
        (step) =>
          (Array.isArray(step.visual.items) && step.visual.items.length >= 2) ||
          Boolean(step.visual.toggleA || step.visual.toggleB) ||
          step.visual.mode === "slice-window",
      );
      await verifyInteractiveWorldTemplate(
        ctx,
        "scope-curtain",
        "T1-F07-05:curtain",
        (step) =>
          Array.isArray(step.visual.scenes) && step.visual.scenes.length >= 2,
      );
    },
  },

  // ── F08: Upgraded 7 Playful & Deep Interactive Templates (5) ────────────
  {
    id: "T1-F08-01",
    tier: 1,
    features: ["F08"],
    title: "shape-sorter triggers .is-bonk on mismatching peg (true) and .is-fit on matching peg (10 ^ 50) with inline SVG",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const match = findShippedTemplateStep(catalog, "shape-sorter", {
        preferredIds: ["tpil4-dtt-every-expr-has-type"],
        persona: "beginner",
      });
      assert.ok(match, "No shipped shape-sorter step found in catalog");

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          match.entry,
          match.persona,
          match.stepIndex,
        );
        const sorter = session.page.locator("[data-testid='lad-shape-sorter']").first();
        await sorter.waitFor({ state: "visible", timeout: 10_000 });
        assert.ok(
          (await sorter.locator("svg").count()) >= 1,
          "Expected inline <svg> inside lad-shape-sorter",
        );

        const trueBtn = sorter.locator(".lad-peg-btn", { hasText: "true" }).first();
        await trueBtn.click();
        await sorter
          .locator(".lad-sorter-reaction.is-bonk")
          .waitFor({ state: "visible", timeout: 5_000 });

        const fitBtn = sorter
          .locator(".lad-peg-btn", { hasText: /10\s*\^\s*50|42/ })
          .first();
        await fitBtn.click();
        await sorter
          .locator(".lad-sorter-reaction.is-fit")
          .waitFor({ state: "visible", timeout: 5_000 });
        session.assertZeroErrors("T1-F08-01");
      });
    },
  },
  {
    id: "T1-F08-02",
    tier: 1,
    features: ["F08"],
    title: "lock-and-key responds interactively across and-vault, or-door (no sticky-lit bug), exists-chest, and forall-gate",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const modes = [
        {
          mode: "and-vault",
          preferredIds: ["tpil4-prop-conjunction-intro"],
        },
        {
          mode: "or-door",
          preferredIds: ["tpil4-dense-disjunction"],
        },
        {
          mode: "exists-chest",
          preferredIds: ["tpil4-axioms-classical-vs-compute"],
        },
        {
          mode: "forall-gate",
          preferredIds: ["tpil4-quant-forall-gate"],
        },
      ] as const;

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const spec of modes) {
          const match =
            (spec.mode === "forall-gate"
              ? findShippedTemplateStep(catalog, "lock-and-key", {
                  preferredIds: spec.preferredIds,
                  predicate: (step) =>
                    step.visual.mode === "forall-gate" &&
                    Array.isArray(step.visual.visitors) &&
                    step.visual.visitors.length >= 2,
                })
              : null) ??
            findShippedTemplateStep(catalog, "lock-and-key", {
              preferredIds: spec.preferredIds,
              predicate: (step) => step.visual.mode === spec.mode,
            });
          assert.ok(
            match,
            `No shipped lock-and-key step with mode="${spec.mode}" found in catalog`,
          );

          await openMatchedTemplateStep(
            session.page,
            session.baseUrl,
            match.entry,
            match.persona,
            match.stepIndex,
          );
          const root = session.page.locator("[data-testid='lad-lock-and-key']").first();
          await root.waitFor({ state: "visible", timeout: 10_000 });

          if (spec.mode === "and-vault") {
            const keys = root.locator(".lad-key-chip");
            assert.ok((await keys.count()) >= 2, "and-vault requires >= 2 key chips");
            await keys.nth(0).click();
            await keys.nth(1).click();
            const insertedCount = await root.locator(".lad-key-chip.is-inserted").count();
            const unlockedCount = await root.locator(".lad-padlock-card.is-unlocked").count();
            assert.ok(
              insertedCount >= 2 || unlockedCount >= 1,
              `and-vault did not unlock after clicking both keys (inserted=${insertedCount}, unlocked=${unlockedCount})`,
            );
          } else if (spec.mode === "or-door") {
            const keys = root.locator(".lad-key-chip");
            assert.ok((await keys.count()) >= 2, "or-door requires >= 2 key chips");
            await keys.nth(0).click();
            const insertedAfterFirst = await root
              .locator(".lad-key-chip.is-inserted")
              .count();
            assert.equal(
              insertedAfterFirst,
              1,
              `or-door sticky-lit bug: expected strictly 1 .lad-key-chip.is-inserted after selecting 1st door, got ${insertedAfterFirst}`,
            );
            await keys.nth(1).click();
            const insertedCount = await root.locator(".lad-key-chip.is-inserted").count();
            const secondClass = (await keys.nth(1).getAttribute("class")) ?? "";
            assert.ok(
              secondClass.includes("is-inserted"),
              "or-door 2nd key did not become .is-inserted on click",
            );
            assert.equal(
              insertedCount,
              1,
              `or-door sticky-lit bug: expected strictly 1 .lad-key-chip.is-inserted after selecting 2nd door, got ${insertedCount}`,
            );
          } else if (spec.mode === "exists-chest") {
            const initialUnlocked = await root
              .locator(".lad-padlock-card.is-unlocked")
              .count();
            const key = root.locator(".lad-key-chip").first();
            const toggleBtns = root.locator("button.lad-mini-chip");

            if (initialUnlocked >= 1) {
              // Prove genuine unlocked -> locked -> unlocked interactive state transition.
              let transitionedToLocked = false;
              const toggleCount = await toggleBtns.count();
              for (let i = 0; i < toggleCount; i++) {
                const btn = toggleBtns.nth(i);
                if ((await btn.isVisible()) && (await btn.isEnabled())) {
                  await btn.click();
                  if (
                    (await root.locator(".lad-padlock-card.is-unlocked").count()) === 0
                  ) {
                    transitionedToLocked = true;
                    break;
                  }
                }
              }
              assert.ok(
                transitionedToLocked,
                `exists-chest started unlocked (${initialUnlocked}) and clicking toggle controls (${toggleCount}) did not transition .lad-padlock-card.is-unlocked to 0 (locked)`,
              );

              if (
                (await key.count()) > 0 &&
                (await key.isVisible()) &&
                (await key.isEnabled())
              ) {
                await key.click();
              } else {
                let reopened = false;
                for (let i = 0; i < toggleCount; i++) {
                  const btn = toggleBtns.nth(i);
                  if ((await btn.isVisible()) && (await btn.isEnabled())) {
                    await btn.click();
                    if (
                      (await root.locator(".lad-padlock-card.is-unlocked").count()) >= 1
                    ) {
                      reopened = true;
                      break;
                    }
                  }
                }
                assert.ok(
                  reopened,
                  "exists-chest toggle did not reopen chest back to unlocked state",
                );
              }

              const reopenedUnlocked = await root
                .locator(".lad-padlock-card.is-unlocked")
                .count();
              assert.ok(
                reopenedUnlocked >= 1,
                "exists-chest did not transition from locked (0) back to unlocked (>= 1) after clicking witness key",
              );
            } else {
              await key.click();
              const unlocked = await root
                .locator(".lad-padlock-card.is-unlocked")
                .count();
              assert.ok(
                unlocked >= 1,
                "exists-chest did not transition from locked (0) to unlocked (>= 1) after clicking witness key",
              );
            }
          } else if (spec.mode === "forall-gate") {
            const chips = root.locator(".lad-mini-chip");
            const count = await chips.count();
            assert.ok(count >= 2, `forall-gate requires >= 2 test-input chips, got ${count}`);
            await chips.nth(1).click();
            const cls1 = (await chips.nth(1).getAttribute("class")) ?? "";
            assert.ok(
              cls1.includes("is-active"),
              "forall-gate chip #2 did not gain .is-active on click",
            );
          }
        }
        session.assertZeroErrors("T1-F08-02");
      });
    },
  },
  {
    id: "T1-F08-03",
    tier: 1,
    features: ["F08"],
    title: "adapter-socket switches cleanly between .is-missing (Bool) and .is-powered (Nat)",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const match = findShippedTemplateStep(catalog, "adapter-socket", {
        preferredIds: ["tpil4-typeclasses-socket"],
        persona: "beginner",
      });
      assert.ok(match, "No shipped adapter-socket step found in catalog");

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          match.entry,
          match.persona,
          match.stepIndex,
        );
        const root = session.page.locator("[data-testid='lad-adapter-socket']").first();
        await root.waitFor({ state: "visible", timeout: 10_000 });

        await root.locator(".lad-peg-btn", { hasText: "Bool" }).first().click();
        await root
          .locator(".lad-socket-result.is-missing")
          .waitFor({ state: "visible", timeout: 5_000 });

        await root.locator(".lad-peg-btn", { hasText: "Nat" }).first().click();
        await root
          .locator(".lad-socket-result.is-powered")
          .waitFor({ state: "visible", timeout: 5_000 });
        session.assertZeroErrors("T1-F08-03");
      });
    },
  },
  {
    id: "T1-F08-04",
    tier: 1,
    features: ["F08"],
    title: "domino-chain supports Push/Break Base/Break Step and displays customStatus when configured",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const standardMatch = findShippedTemplateStep(catalog, "domino-chain", {
        preferredIds: ["tpil4-induction-domino-chain"],
        persona: "beginner",
      });
      assert.ok(standardMatch, "No shipped domino-chain step found for standard induction");

      const customMatch =
        findShippedTemplateStep(catalog, "domino-chain", {
          preferredIds: ["tpil4-dense-well-founded"],
          predicate: (step) =>
            Boolean(step.visual.customStatus && typeof step.visual.customStatus === "object"),
        }) ??
        findShippedTemplateStep(catalog, "domino-chain", {
          preferredIds: ["tpil4-dense-well-founded"],
          persona: "beginner",
        });
      assert.ok(customMatch, "No shipped domino-chain step found for well-founded customStatus check");

      await ctx.withPage({ site: "hub" }, async (session) => {
        // Part 1: Standard Push Base / Break Base / Break Step controls.
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          standardMatch.entry,
          standardMatch.persona,
          standardMatch.stepIndex,
        );
        const root = session.page.locator("[data-testid='lad-domino-chain']").first();
        await root.waitFor({ state: "visible", timeout: 10_000 });
        const statusLoc = root.locator(".lad-domino-footer .lad-domino-status");

        await root.locator(".lad-domino-btns button", { hasText: /Break Base/i }).click();
        const sBreakBase = (await statusLoc.innerText()).trim();
        await root.locator(".lad-domino-btns button", { hasText: /Break Step/i }).click();
        const sBreakStep = (await statusLoc.innerText()).trim();
        await root.locator(".lad-domino-btns button", { hasText: /Push/i }).click();
        const sPushed = (await statusLoc.innerText()).trim();

        assert.equal(
          new Set([sBreakBase, sBreakStep, sPushed]).size,
          3,
          `Expected 3 distinct domino-chain status messages, got: ${JSON.stringify([sBreakBase, sBreakStep, sPushed])}`,
        );

        // Part 2: customStatus footer accuracy on countdown / well-founded chain.
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          customMatch.entry,
          customMatch.persona,
          customMatch.stepIndex,
        );
        const customRoot = session.page.locator("[data-testid='lad-domino-chain']").first();
        await customRoot.waitFor({ state: "visible", timeout: 10_000 });
        await customRoot.locator(".lad-domino-btns button", { hasText: /Push/i }).click();
        const customStatusText = stripInlineMarkdownAndNormalize(
          (await customRoot
            .locator(".lad-domino-footer .lad-domino-status")
            .textContent()) ?? "",
        );

        const rawCustomStatus = customMatch.step.visual.customStatus as
          | { pushed?: string }
          | undefined;
        assert.ok(
          rawCustomStatus?.pushed,
          `Expected ${customMatch.entry.id} domino-chain to define visual.customStatus.pushed`,
        );
        const expectedPushed = stripInlineMarkdownAndNormalize(
          rawCustomStatus.pushed,
        );
        assert.ok(
          !customStatusText.includes("k → k+1"),
          `domino-chain customStatus concept still rendered hardcoded induction footer: "${customStatusText}"`,
        );
        assert.ok(
          customStatusText.includes(expectedPushed),
          `Expected domino-chain footer to display customStatus.pushed ("${expectedPushed}"), got: "${customStatusText}"`,
        );
        session.assertZeroErrors("T1-F08-04");
      });
    },
  },
  {
    id: "T1-F08-05",
    tier: 1,
    features: ["F08"],
    title: "dependent-dial (false→String & no 120px truncation), rewrite-lens (.is-proved), and memory-lab (all 3 modes) work interactively",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");

      const dialMatch =
        findShippedTemplateStep(catalog, "dependent-dial", {
          preferredIds: ["tpil4-dense-dependent-arrow"],
          persona: "beginner",
          predicate: (step) =>
            Array.isArray(step.visual.cases) &&
            (step.visual.cases as unknown[]).some((c) => {
              const raw = JSON.stringify(c);
              return /"false"/i.test(raw) && raw.includes("String");
            }),
        }) ??
        findShippedTemplateStep(catalog, "dependent-dial", {
          preferredIds: ["tpil4-dense-dependent-arrow"],
          persona: "beginner",
        });
      assert.ok(dialMatch, "No shipped dependent-dial step found");

      const rwMatch =
        findShippedTemplateStep(catalog, "rewrite-lens", {
          preferredIds: ["tpil4-dense-local-let"],
          persona: "beginner",
          predicate: (step) => {
            const steps = step.visual.steps;
            if (!Array.isArray(steps) || steps.length < 2) return false;
            const last = steps[steps.length - 1] as { status?: string } | undefined;
            return last?.status === "proved";
          },
        }) ??
        findShippedTemplateStep(catalog, "rewrite-lens", {
          preferredIds: ["tpil4-dense-local-let"],
          persona: "beginner",
        });
      assert.ok(rwMatch, "No shipped rewrite-lens step found");

      const memModes = [
        { mode: "refcount", preferredIds: ["fpil-dense-rc-inplace"] },
        { mode: "layout", preferredIds: ["fpil-dense-arrays-layout"] },
        { mode: "stack-order", preferredIds: ["fpil-dense-transformer-order"] },
      ] as const;

      await ctx.withPage({ site: "hub" }, async (session) => {
        // 1. dependent-dial
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          dialMatch.entry,
          dialMatch.persona,
          dialMatch.stepIndex,
        );
        const dial = session.page.locator("[data-testid='lad-dependent-dial']").first();
        await dial.waitFor({ state: "visible", timeout: 10_000 });
        await dial.locator(".lad-dial-pill", { hasText: /false/i }).first().click();
        const typeVal = (await dial.locator(".lad-dial-type-val").innerText()).trim();
        assert.ok(
          typeVal.includes("String"),
          `Expected dependent-dial false pill to display String return type, got: "${typeVal}"`,
        );

        const sigMetrics = await dial.locator(".lad-dial-sig").evaluate((el) => {
          const cs = window.getComputedStyle(el);
          return {
            maxWidth: cs.maxWidth,
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth,
            text: (el.textContent ?? "").trim(),
          };
        });
        assert.notEqual(
          sigMetrics.maxWidth,
          "120px",
          `dependent-dial .lad-dial-sig still has truncated max-width: 120px (${JSON.stringify(sigMetrics)})`,
        );
        assert.ok(
          sigMetrics.scrollWidth <= sigMetrics.clientWidth + 2,
          `dependent-dial .lad-dial-sig text is clipped horizontally (scrollWidth=${sigMetrics.scrollWidth} > clientWidth=${sigMetrics.clientWidth})`,
        );

        // 2. rewrite-lens
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          rwMatch.entry,
          rwMatch.persona,
          rwMatch.stepIndex,
        );
        const rw = session.page.locator("[data-testid='lad-rewrite-lens']").first();
        await rw.waitFor({ state: "visible", timeout: 10_000 });
        const rwPills = rw.locator(".lad-rw-pill");
        const rwPillCount = await rwPills.count();
        assert.ok(rwPillCount >= 2, `Expected >= 2 .lad-rw-pill steps, got ${rwPillCount}`);
        await rwPills.nth(rwPillCount - 1).click();
        await rw
          .locator(".lad-rw-lens.is-proved")
          .waitFor({ state: "visible", timeout: 5_000 });

        // 3. memory-lab across all 3 modes
        for (const m of memModes) {
          const memMatch = findShippedTemplateStep(catalog, "memory-lab", {
            preferredIds: m.preferredIds,
            predicate: (step) => step.visual.mode === m.mode,
          });
          assert.ok(
            memMatch,
            `No shipped memory-lab step with mode="${m.mode}" found in catalog`,
          );
          await openMatchedTemplateStep(
            session.page,
            session.baseUrl,
            memMatch.entry,
            memMatch.persona,
            memMatch.stepIndex,
          );
          const lab = session.page.locator("[data-testid='lad-memory-lab']").first();
          await lab.waitFor({ state: "visible", timeout: 10_000 });
          const chips = lab.locator("button.lad-mini-chip");
          const chipCount = await chips.count();
          assert.ok(
            chipCount >= 1,
            `Expected >= 1 interactive .lad-mini-chip in memory-lab (${m.mode})`,
          );
          const before = await snapshotContainerState(lab);
          for (let i = 0; i < chipCount; i++) {
            const chip = chips.nth(i);
            if ((await chip.isVisible()) && (await chip.isEnabled())) {
              await chip.click();
            }
          }
          const after = await snapshotContainerState(lab);
          if (chipCount === 1) {
            assert.notEqual(
              after,
              before,
              `memory-lab (${m.mode}) single toggle button did not change state`,
            );
          } else {
            await chips.nth(0).click();
            const stateA = await snapshotContainerState(lab);
            await chips.nth(1).click();
            const stateB = await snapshotContainerState(lab);
            assert.notEqual(
              stateA,
              stateB,
              `memory-lab (${m.mode}) toggle buttons produced identical states`,
            );
          }
        }
        session.assertZeroErrors("T1-F08-05");
      });
    },
  },

  // ── F09: 8 Core & Advanced Templates with data-testid Parity (5) ────────
  {
    id: "T1-F09-01",
    tier: 1,
    features: ["F09"],
    title: "typed-boxes (lad-tpl-typed-boxes) and mental-bridge (lad-tpl-mental-bridge) render with exact data-testid parity",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const boxesMatch = findShippedTemplateStep(catalog, "typed-boxes", {
        preferredIds: ["tpil4-dtt-composite-types", "tpil4-dtt-types-as-objects"],
      });
      const bridgeMatch = findShippedTemplateStep(catalog, "mental-bridge", {
        preferredIds: ["tpil4-dtt-every-expr-has-type"],
      });
      assert.ok(boxesMatch, "No shipped typed-boxes step found");
      assert.ok(bridgeMatch, "No shipped mental-bridge step found");

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          boxesMatch.entry,
          boxesMatch.persona,
          boxesMatch.stepIndex,
        );
        const boxesLoc = session.page
          .locator(`[data-testid='${TEMPLATE_TEST_IDS["typed-boxes"]}']`)
          .first();
        await boxesLoc.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        assert.ok(
          (await boxesLoc.count()) > 0 && (await boxesLoc.isVisible()),
          `Expected [data-testid='${TEMPLATE_TEST_IDS["typed-boxes"]}'] to be visible on ${boxesMatch.entry.id}/${boxesMatch.persona}`,
        );

        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          bridgeMatch.entry,
          bridgeMatch.persona,
          bridgeMatch.stepIndex,
        );
        const bridgeLoc = session.page
          .locator(`[data-testid='${TEMPLATE_TEST_IDS["mental-bridge"]}']`)
          .first();
        await bridgeLoc.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        assert.ok(
          (await bridgeLoc.count()) > 0 && (await bridgeLoc.isVisible()),
          `Expected [data-testid='${TEMPLATE_TEST_IDS["mental-bridge"]}'] to be visible on ${bridgeMatch.entry.id}/${bridgeMatch.persona}`,
        );
        session.assertZeroErrors("T1-F09-01");
      });
    },
  },
  {
    id: "T1-F09-02",
    tier: 1,
    features: ["F09"],
    title: "function-pipe (lad-tpl-function-pipe) renders with interactiveInputs updating pipe output live",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const match = findShippedTemplateStep(catalog, "function-pipe", {
        preferredIds: ["fpil-eval-algebra-machine"],
        predicate: (step) =>
          Array.isArray(step.visual.interactiveInputs) &&
          step.visual.interactiveInputs.length >= 2,
      });
      assert.ok(
        match,
        "No shipped function-pipe step with >= 2 interactiveInputs found",
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          match.entry,
          match.persona,
          match.stepIndex,
        );
        const pipe = session.page
          .locator(`[data-testid='${TEMPLATE_TEST_IDS["function-pipe"]}']`)
          .first();
        await pipe.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        assert.ok(
          (await pipe.count()) > 0 && (await pipe.isVisible()),
          `Expected [data-testid='${TEMPLATE_TEST_IDS["function-pipe"]}'] to be visible on ${match.entry.id}/${match.persona}`,
        );

        const chips = pipe.locator("button.lad-mini-chip");
        assert.ok((await chips.count()) >= 2, "Expected >= 2 interactive input chips");
        await chips.nth(0).click();
        const text0 = await pipe.innerText();
        await chips.nth(1).click();
        const text1 = await pipe.innerText();
        assert.notEqual(
          text1,
          text0,
          "Clicking a different function-pipe interactiveInputs chip did not update output text",
        );
        session.assertZeroErrors("T1-F09-02");
      });
    },
  },
  {
    id: "T1-F09-03",
    tier: 1,
    features: ["F09"],
    title: "proof-board (lad-tpl-proof-board) and curry-howard (lad-tpl-curry-howard) render with exact data-testid parity",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const proofMatch = findShippedTemplateStep(catalog, "proof-board", {
        preferredIds: ["tpil4-prop-theorem-as-def"],
      });
      const chMatch = findShippedTemplateStep(catalog, "curry-howard", {
        preferredIds: ["tpil4-dtt-composite-types"],
      });
      assert.ok(proofMatch, "No shipped proof-board step found");
      assert.ok(chMatch, "No shipped curry-howard step found");

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          proofMatch.entry,
          proofMatch.persona,
          proofMatch.stepIndex,
        );
        const proofLoc = session.page
          .locator(`[data-testid='${TEMPLATE_TEST_IDS["proof-board"]}']`)
          .first();
        await proofLoc.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        assert.ok(
          (await proofLoc.count()) > 0 && (await proofLoc.isVisible()),
          `Expected [data-testid='${TEMPLATE_TEST_IDS["proof-board"]}'] to be visible on ${proofMatch.entry.id}/${proofMatch.persona}`,
        );

        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          chMatch.entry,
          chMatch.persona,
          chMatch.stepIndex,
        );
        const chLoc = session.page
          .locator(`[data-testid='${TEMPLATE_TEST_IDS["curry-howard"]}']`)
          .first();
        await chLoc.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        assert.ok(
          (await chLoc.count()) > 0 && (await chLoc.isVisible()),
          `Expected [data-testid='${TEMPLATE_TEST_IDS["curry-howard"]}'] to be visible on ${chMatch.entry.id}/${chMatch.persona}`,
        );
        session.assertZeroErrors("T1-F09-03");
      });
    },
  },
  {
    id: "T1-F09-04",
    tier: 1,
    features: ["F09"],
    title: "monad-railway (lad-tpl-monad-railway) toggles cleanly between happy path and error/detour track",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const match = findShippedTemplateStep(catalog, "monad-railway", {
        preferredIds: ["fpil-io-step-by-step", "fpil-monad-typeclass"],
      });
      assert.ok(match, "No shipped monad-railway step found");

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          match.entry,
          match.persona,
          match.stepIndex,
        );
        const rail = session.page
          .locator(`[data-testid='${TEMPLATE_TEST_IDS["monad-railway"]}']`)
          .first();
        await rail.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        assert.ok(
          (await rail.count()) > 0 && (await rail.isVisible()),
          `Expected [data-testid='${TEMPLATE_TEST_IDS["monad-railway"]}'] to be visible on ${match.entry.id}/${match.persona}`,
        );

        const buttons = rail.locator("button, [role='button']");
        const btnCount = await buttons.count();
        assert.ok(
          btnCount >= 1,
          "Expected >= 1 interactive detour/station control inside lad-tpl-monad-railway",
        );

        const before = await snapshotContainerState(rail);
        let changed = false;
        let clicked = 0;
        for (let i = 0; i < btnCount && clicked < 4; i++) {
          const btn = buttons.nth(i);
          if ((await btn.isVisible()) && (await btn.isEnabled())) {
            await btn.click();
            clicked++;
            const current = await snapshotContainerState(rail);
            if (current !== before) {
              changed = true;
              break;
            }
          }
        }
        assert.ok(
          changed,
          "Clicking monad-railway station/detour controls did not toggle happy vs bypass state",
        );
        session.assertZeroErrors("T1-F09-04");
      });
    },
  },
  {
    id: "T1-F09-05",
    tier: 1,
    features: ["F09"],
    title: "inductive-tree (lad-tpl-inductive-tree) and universe-tower (lad-tpl-universe-tower + Russell's Paradox) render with clickable controls",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const treeMatch = findShippedTemplateStep(catalog, "inductive-tree", {
        preferredIds: ["tpil4-inductive-constructors"],
      });
      const towerMatch = findShippedTemplateStep(catalog, "universe-tower", {
        preferredIds: ["tpil4-dtt-universe-hierarchy"],
      });
      assert.ok(treeMatch, "No shipped inductive-tree step found");
      assert.ok(towerMatch, "No shipped universe-tower step found");

      await ctx.withPage({ site: "hub" }, async (session) => {
        // 1. inductive-tree clickable nodes
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          treeMatch.entry,
          treeMatch.persona,
          treeMatch.stepIndex,
        );
        const tree = session.page
          .locator(`[data-testid='${TEMPLATE_TEST_IDS["inductive-tree"]}']`)
          .first();
        await tree.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        assert.ok(
          (await tree.count()) > 0 && (await tree.isVisible()),
          `Expected [data-testid='${TEMPLATE_TEST_IDS["inductive-tree"]}'] to be visible on ${treeMatch.entry.id}/${treeMatch.persona}`,
        );
        const treeBtns = tree.locator("button, [role='button']");
        const treeBtnCount = await treeBtns.count();
        assert.ok(
          treeBtnCount >= 1,
          `Expected clickable node buttons inside lad-tpl-inductive-tree, found ${treeBtnCount}`,
        );
        const treeBefore = await snapshotContainerState(tree);
        let treeChanged = false;
        let treeClicked = 0;
        for (let i = 0; i < treeBtnCount && treeClicked < 4; i++) {
          const btn = treeBtns.nth(i);
          if ((await btn.isVisible()) && (await btn.isEnabled())) {
            await btn.click();
            treeClicked++;
            if ((await snapshotContainerState(tree)) !== treeBefore) {
              treeChanged = true;
              break;
            }
          }
        }
        assert.ok(
          treeChanged,
          "Clicking inductive-tree nodes did not visibly update selection/highlight state",
        );

        // 2. universe-tower clickable floors + Russell's Paradox trigger
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          towerMatch.entry,
          towerMatch.persona,
          towerMatch.stepIndex,
        );
        const tower = session.page
          .locator(`[data-testid='${TEMPLATE_TEST_IDS["universe-tower"]}']`)
          .first();
        await tower.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        assert.ok(
          (await tower.count()) > 0 && (await tower.isVisible()),
          `Expected [data-testid='${TEMPLATE_TEST_IDS["universe-tower"]}'] to be visible on ${towerMatch.entry.id}/${towerMatch.persona}`,
        );

        // 2a. Verify clickable floor buttons (non-paradox buttons) update DOM state.
        const paradoxRe = /paradox|russell|type\s*:\s*type/i;
        const allTowerBtns = tower.locator("button, [role='button']");
        const allTowerBtnCount = await allTowerBtns.count();
        const floorStates = new Set<string>();
        floorStates.add(await snapshotContainerState(tower));
        let floorClicked = 0;
        for (let i = 0; i < allTowerBtnCount && floorClicked < 4; i++) {
          const btn = allTowerBtns.nth(i);
          if (!(await btn.isVisible()) || !(await btn.isEnabled())) continue;
          const label = ((await btn.textContent()) ?? "").trim();
          if (paradoxRe.test(label)) continue;
          await btn.click();
          floorClicked++;
          floorStates.add(await snapshotContainerState(tower));
        }
        assert.ok(
          floorClicked >= 1,
          "Expected >= 1 enabled clickable floor button inside lad-tpl-universe-tower",
        );
        assert.ok(
          floorStates.size >= 2,
          `Clicking universe-tower floor button(s) (${floorClicked}) did not visibly update floor selection/inspector state`,
        );

        // 2b. Verify Russell's Paradox trigger renders paradox alarm/warning visibly.
        const paradoxBtn = tower
          .locator("button, [role='button']", {
            hasText: paradoxRe,
          })
          .first();
        assert.ok(
          (await paradoxBtn.count()) >= 1 &&
            (await paradoxBtn.isVisible()) &&
            (await paradoxBtn.isEnabled()),
          "Expected interactive Russell's Paradox button inside lad-tpl-universe-tower",
        );
        const towerBeforeParadox = await snapshotContainerState(tower);
        await paradoxBtn.click();
        const towerAfterParadox = await snapshotContainerState(tower);
        assert.notEqual(
          towerAfterParadox,
          towerBeforeParadox,
          "Clicking Russell's Paradox button did not visibly update universe-tower state",
        );
        const towerTextAfterParadox = stripInlineMarkdownAndNormalize(
          (await tower.textContent()) ?? "",
        );
        assert.ok(
          /paradox|russell|contradiction|inconsisten|loop|infinite|boom|alarm/i.test(
            towerTextAfterParadox,
          ),
          `Expected visible Russell's Paradox warning/alarm text after clicking paradox button, got: "${towerTextAfterParadox}"`,
        );
        session.assertZeroErrors("T1-F09-05");
      });
    },
  },

  // ── F10: StagePlayer Motion, Auto-Pause, Reduced Motion & QED64 Sync (5) ─
  {
    id: "T1-F10-01",
    tier: 1,
    features: ["F10"],
    title: "Advancing between two consecutive steps sharing the same template preserves visual root DOM identity (no remount)",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      let pair: {
        entry: StudioCatalogEntry;
        persona: PersonaId;
        stepIndex: number;
        template: string;
      } | null = null;

      const ordered = [
        ...catalog.filter((e) => e.id === "tpil4-prop-conjunction-intro"),
        ...catalog.filter((e) => e.id !== "tpil4-prop-conjunction-intro"),
      ];

      for (const entry of ordered) {
        for (const persona of PERSONA_IDS) {
          const steps = entry.variants[persona]?.steps;
          if (!steps || steps.length < 2) continue;
          for (let i = 0; i < steps.length - 1; i++) {
            const t0 = steps[i]?.visual?.template;
            const t1 = steps[i + 1]?.visual?.template;
            if (t0 && t0 === t1 && t0 in TEMPLATE_TEST_IDS) {
              pair = { entry, persona, stepIndex: i, template: t0 };
              break;
            }
          }
          if (pair) break;
        }
        if (pair) break;
      }

      assert.ok(
        pair,
        "Could not find any shipped concept with two consecutive steps sharing the same visual template",
      );

      const templateTestId = TEMPLATE_TEST_IDS[pair!.template as TemplateId];
      const visualSelector = `[data-testid='lad-stage-player'] [data-testid='${templateTestId}']`;

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openMatchedTemplateStep(
          session.page,
          session.baseUrl,
          pair!.entry,
          pair!.persona,
          pair!.stepIndex,
        );

        const visualRoot = session.page.locator(visualSelector).first();
        await visualRoot.waitFor({ state: "visible", timeout: 5_000 });
        const beforeHandle = await visualRoot.elementHandle();
        assert.ok(
          beforeHandle,
          `Expected mounted visual root ${visualSelector} before step advance`,
        );

        await session.page.locator("[data-testid='lad-next-step']").click();
        await session.page.waitForFunction(
          (expected) => {
            const c = document.querySelector(".lad-step-counter");
            return (c?.textContent ?? "").trim().startsWith(expected);
          },
          `Step ${pair!.stepIndex + 2}/`,
          { timeout: 5_000 },
        );

        const result = await beforeHandle.evaluate(
          (beforeEl, sel: string) => {
            const afterEl = document.querySelector(sel);
            return {
              connected: beforeEl.isConnected,
              sameNode: Object.is(beforeEl, afterEl),
            };
          },
          visualSelector,
        );
        await beforeHandle.dispose();

        assert.equal(
          result.sameNode && result.connected,
          true,
          `StagePlayer remounted same-template (${pair!.template} -> ${templateTestId}) visual root on ${pair!.entry.id}/${pair!.persona} step ${pair!.stepIndex + 1}->${pair!.stepIndex + 2} (sameNode=${result.sameNode}, connected=${result.connected})`,
        );
        session.assertZeroErrors("T1-F10-01");
      });
    },
  },
  {
    id: "T1-F10-02",
    tier: 1,
    features: ["F10"],
    title: "Interacting with a playable visual toy while autoplay is running immediately pauses autoplay",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
          persona: "beginner",
        });
        await stepStagePlayerToIndex(session.page, 0);
        await session.page
          .locator("[data-testid='lad-shape-sorter']")
          .waitFor({ state: "visible", timeout: 10_000 });

        await ensureStagePlayerPlaying(session.page);
        const playPause = session.page.locator("[data-testid='lad-play-pause']").first();
        assert.equal(
          (await playPause.innerText()).trim(),
          "Pause",
          "StagePlayer must be playing before clicking the interactive toy",
        );

        const counterBefore = (
          await session.page.locator(".lad-step-counter").first().innerText()
        ).trim();

        await session.page
          .locator("[data-testid='lad-shape-sorter'] .lad-peg-btn", { hasText: "true" })
          .first()
          .click();

        const labelAfterClick = (await playPause.innerText()).trim();
        const ariaAfterClick = (await playPause.getAttribute("aria-label")) ?? "";
        assert.ok(
          labelAfterClick === "Play" || /play/i.test(ariaAfterClick),
          `Expected interacting with shape-sorter peg to auto-pause StagePlayer (button text="Play"), got text="${labelAfterClick}" aria-label="${ariaAfterClick}"`,
        );

        await session.page.waitForTimeout(3_600);
        const counterAfterWait = (
          await session.page.locator(".lad-step-counter").first().innerText()
        ).trim();
        assert.equal(
          counterAfterWait,
          counterBefore,
          `Autoplay kept advancing after toy interaction (${counterBefore} -> ${counterAfterWait})`,
        );
        session.assertZeroErrors("T1-F10-02");
      });
    },
  },
  {
    id: "T1-F10-03",
    tier: 1,
    features: ["F10"],
    title: "StagePlayer buttons (Prev/Next/Play/Pause/Speed) and keyboard shortcuts (ArrowRight/ArrowLeft/Space) work cleanly",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
          persona: "beginner",
        });
        await stepStagePlayerToIndex(session.page, 0);

        const player = session.page.locator("[data-testid='lad-stage-player']").first();
        const counter = player.locator(".lad-step-counter");
        const nextBtn = player.locator("[data-testid='lad-next-step']");
        const prevBtn = player.locator("[data-testid='lad-prev-step']");
        const playPause = player.locator("[data-testid='lad-play-pause']");
        const speedBtn = player.locator("[data-testid='lad-speed-btn']");

        assert.ok((await counter.innerText()).trim().startsWith("Step 1/"));
        await nextBtn.click();
        assert.ok((await counter.innerText()).trim().startsWith("Step 2/"));
        await prevBtn.click();
        assert.ok((await counter.innerText()).trim().startsWith("Step 1/"));

        assert.equal((await playPause.innerText()).trim(), "Play");
        await playPause.click();
        assert.equal((await playPause.innerText()).trim(), "Pause");
        await playPause.click();
        assert.equal((await playPause.innerText()).trim(), "Play");

        const speeds: string[] = [(await speedBtn.innerText()).trim()];
        for (let i = 0; i < 4; i++) {
          await speedBtn.click();
          speeds.push((await speedBtn.innerText()).trim());
        }
        assert.deepEqual(
          speeds,
          ["1x", "1.5x", "0.5x", "0.75x", "1x"],
          `Unexpected speed cycle: ${JSON.stringify(speeds)}`,
        );

        // Keyboard shortcuts on focused StagePlayer.
        await player.focus();
        await session.page.keyboard.press("ArrowRight");
        assert.ok(
          (await counter.innerText()).trim().startsWith("Step 2/"),
          "ArrowRight keyboard shortcut did not advance step",
        );
        await session.page.keyboard.press("ArrowLeft");
        assert.ok(
          (await counter.innerText()).trim().startsWith("Step 1/"),
          "ArrowLeft keyboard shortcut did not step back",
        );
        await session.page.keyboard.press("Space");
        assert.equal(
          (await playPause.innerText()).trim(),
          "Pause",
          "Space keyboard shortcut did not toggle Play -> Pause",
        );
        await session.page.keyboard.press("Space");
        assert.equal(
          (await playPause.innerText()).trim(),
          "Play",
          "Space keyboard shortcut did not toggle Pause -> Play",
        );
        session.assertZeroErrors("T1-F10-03");
      });
    },
  },
  {
    id: "T1-F10-04",
    tier: 1,
    features: ["F10"],
    title: "prefers-reduced-motion: reduce suppresses active SMIL <animate*> elements in rendered SVG templates",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const pipeMatch = findShippedTemplateStep(catalog, "function-pipe", {
        preferredIds: ["fpil-eval-algebra-machine"],
        persona: "beginner",
      });
      const treeMatch = findShippedTemplateStep(catalog, "inductive-tree", {
        preferredIds: ["tpil4-inductive-constructors"],
        persona: "beginner",
      });
      assert.ok(pipeMatch, "No shipped function-pipe step found");
      assert.ok(treeMatch, "No shipped inductive-tree step found");

      await ctx.withPage(
        { site: "hub", reducedMotion: "reduce" },
        async (session) => {
          for (const item of [
            { label: "function-pipe", match: pipeMatch },
            { label: "inductive-tree", match: treeMatch },
          ]) {
            await openMatchedTemplateStep(
              session.page,
              session.baseUrl,
              item.match.entry,
              item.match.persona,
              item.match.stepIndex,
            );
            const player = session.page.locator("[data-testid='lad-stage-player']").first();
            const svgCount = await player.locator("svg").count();
            assert.ok(
              svgCount >= 1,
              `Expected inline <svg> on ${item.label} (${item.match.entry.id})`,
            );
            const smilCount = await player
              .locator("svg animate, svg animateMotion, svg animateTransform")
              .count();
            assert.equal(
              smilCount,
              0,
              `prefers-reduced-motion: reduce failed to suppress SMIL elements on ${item.label} (${item.match.entry.id}): found ${smilCount} active SMIL element(s)`,
            );
          }
          session.assertZeroErrors("T1-F10-04");
        },
      );
    },
  },
  {
    id: "T1-F10-05",
    tier: 1,
    features: ["F10"],
    title: "Clicking lad-try-qed64-btn switches to QED64 tab and syncs concept Lean snippet into #code= and .qed64-sub",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);

        const animTab = session.page.locator("[data-testid='sideview-tab-animations']");
        assert.equal(await animTab.getAttribute("aria-selected"), "true");

        const tryBtn = session.page.locator("[data-testid='lad-try-qed64-btn']").first();
        await tryBtn.waitFor({ state: "visible", timeout: 10_000 });
        await tryBtn.click();

        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        assert.equal(
          await qedTab.getAttribute("aria-selected"),
          "true",
          "Clicking lad-try-qed64-btn must switch sideview-tab-qed64 to aria-selected=true",
        );

        const iframe = session.page.locator("[data-testid='qed64-iframe']");
        await iframe.waitFor({ state: "visible", timeout: 10_000 });
        const src = (await iframe.getAttribute("src")) ?? "";
        assert.ok(
          src.includes("snapshots=snapshots%2Finit-only"),
          `Expected qed64-iframe src to remain init-only, got: ${src}`,
        );
        assert.ok(
          src.includes("#code="),
          `Expected qed64-iframe src to carry synced Lean snippet in #code=, got: ${src}`,
        );

        const sub = (
          await session.page.locator(".qed64-sub").first().innerText()
        ).trim();
        assert.ok(
          sub.length > 0 && sub !== "Lean 4.36 Core",
          `Expected .qed64-sub to update to synced concept name, got: "${sub}"`,
        );
        session.assertZeroMathlibRequests("T1-F10-05");
        session.assertZeroErrors("T1-F10-05");
      });
    },
  },
];
