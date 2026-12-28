async page => {
  const ONLY_COMPONENTS = []; // e.g. ['Button', 'Link'], empty = all
  const OUT = '.playwright-mcp/shots';
  const STORYBOOK = 'http://localhost:6006';
  const PARALLEL_TABS = 4; // max 5: Chrome allows 6 connections per host, hot reload holds one per tab

  const componentOf = story => story.title.replace('Screenshots/', '');
  const index = await (await fetch(`${STORYBOOK}/index.json`)).json();
  const stories = Object.values(index.entries).filter(
    entry =>
      entry.type === 'story' &&
      entry.title.startsWith('Screenshots/') &&
      (!ONLY_COMPONENTS.length || ONLY_COMPONENTS.includes(componentOf(entry))),
  );

  const errors = [];
  let screenshotCount = 0;

  const captureStory = async (tab, story) => {
    const label = `${componentOf(story)}~${story.name}`.replace(/ /g, '_');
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

        await tab.waitForTimeout(1200); // fonts, chart and overlay animations
        const captureViewport =
          (await shot.getAttribute('data-capture')) === 'viewport';
        await (captureViewport ? tab : shot).screenshot({
          path: `${OUT}/${label}__${theme}-${state}.png`,
          animations: 'disabled',
        });
        screenshotCount += 1;
      }
    }
  };

  const queue = [...stories];
  const captureQueue = async () => {
    const tab = await page.context().newPage();
    await tab.emulateMedia({ reducedMotion: 'reduce' });
    await tab.setViewportSize({ width: 900, height: 650 });
    while (queue.length) await captureStory(tab, queue.shift());
    await tab.close();
  };
  await Promise.all(Array.from({ length: PARALLEL_TABS }, captureQueue));

  return { stories: stories.length, screenshots: screenshotCount, errors };
}
