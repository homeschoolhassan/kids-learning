/* Makes the browser's Back button step through the screens of an app that has one page.
   const screens = Steps(show)      show(screen, true) runs when the visitor pressed Back or Forward
   screens.to(screen)               opens a screen; going to the one before is the same as pressing Back
   screens.to(screen, true)         opens a screen in place of this one
   A screen is any plain value, such as 'home' or ['unit', 3]. The first one opened is where Back leaves the page. */
window.Steps = (show) => {
  let trail = [], at = -1;
  addEventListener('popstate', (e) => {
    if (!trail.length) return;
    at = Math.min(e.state?.step ?? 0, trail.length - 1);
    show(JSON.parse(trail[at]), true);
  });
  return {
    to(screen, instead) {
      const key = JSON.stringify(screen);
      if (at < 0) { at = 0; trail = [key]; history.replaceState({ step: 0 }, ''); return show(screen); }
      if (key === trail[at]) return show(screen);
      if (at && key === trail[at - 1]) return history.back();
      if (instead) { trail[at] = key; return show(screen); }
      trail = [...trail.slice(0, ++at), key];
      history.pushState({ step: at }, '');
      return show(screen);
    },
  };
};
