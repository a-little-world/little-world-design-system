async page => {
  const ONLY_COMPONENTS = []; // e.g. ['Button', 'Link'], empty = all
  const STORYBOOK = 'http://localhost:6006';
  const AXE = 'node_modules/.pnpm/node_modules/axe-core/axe.min.js';
  const PARALLEL_TABS = 4; // max 5: Chrome allows 6 connections per host, hot reload holds one per tab
  // false positive: forwards focus into the open menu
  const RADIX_FOCUS_PROXY = 'nav span[aria-hidden="true"][tabindex="0"]';

  const componentOf = story => story.title.replace('Screenshots/', '');
  const index = await (await fetch(`${STORYBOOK}/index.json`)).json();
  const stories = Object.values(index.entries).filter(
    entry =>
      entry.type === 'story' &&
      entry.title.startsWith('Screenshots/') &&
      (!ONLY_COMPONENTS.length || ONLY_COMPONENTS.includes(componentOf(entry))),
  );

  const errors = [];
  const statesByViolation = {};

  const findViolations = radixFocusProxy =>
    window.axe
      .run({ include: ['body'], exclude: [radixFocusProxy] }, {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
        },
      })
      .then(({ violations }) =>
        violations.flatMap(({ id, nodes }) =>
          nodes.map(({ target, any, all, none }) => {
            const contrast = [...any, ...all, ...none].find(
              check => check.data?.contrastRatio,
            )?.data;
            const details = contrast
              ? ` [${contrast.fgColor} on ${contrast.bgColor} = ${contrast.contrastRatio}]`
              : '';
            return { rule: id, element: `${target.join(' ')}${details}` };
          }),
        ),
      );

  const auditStory = async (tab, story) => {
    for (const theme of ['light', 'dark']) {
      for (const state of ['enabled', 'disabled']) {
        await tab.goto(
          `${STORYBOOK}/iframe.html?id=${story.id}&args=disabled:!${state === 'disabled'}&globals=theme:${theme}&viewMode=story`,
        );
        const shot = tab.locator('#shot');
        try {
          await shot.waitFor({ timeout: 15000 });
        } catch {
          errors.push(`${story.id} ${theme} ${state}: did not render`);
          continue;
        }
        const hasDisabledState =
          (await shot.getAttribute('data-has-disabled-state')) === 'true';
        if (state === 'disabled' && !hasDisabledState) continue;

        await tab.waitForTimeout(800); // transitions skew contrast results
        await tab.addScriptTag({ path: AXE });
        for (const { rule, element } of await tab.evaluate(findViolations, RADIX_FOCUS_PROXY)) {
          const violation = `${rule} | ${componentOf(story)} · ${story.name} | ${element}`;
          (statesByViolation[violation] ||= []).push(`${theme}-${state}`);
        }
      }
    }
  };

  const queue = [...stories];
  const auditQueue = async () => {
    const tab = await page.context().newPage();
    await tab.emulateMedia({ reducedMotion: 'reduce' });
    await tab.setViewportSize({ width: 900, height: 650 });
    while (queue.length) await auditStory(tab, queue.shift());
    await tab.close();
  };
  await Promise.all(Array.from({ length: PARALLEL_TABS }, auditQueue));

  return {
    stories: stories.length,
    errors,
    violations: Object.entries(statesByViolation)
      .map(([violation, states]) => `${violation} | ${states.join(', ')}`)
      .sort(),
  };
}
