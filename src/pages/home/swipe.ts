/**
 * Whether the browser itself just animated the way back or forward, like the swipe from the
 * edge of an iPhone. The new page is already in view then, so it must not animate once more.
 * Listens before the router does, because this file loads before the router starts.
 */
export const swipe = { done: false };

addEventListener('popstate', (event) => {
  swipe.done = event.hasUAVisualTransition === true;
});
