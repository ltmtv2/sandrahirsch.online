/**
 * One dataLayer push per split test and page view.
 * The test decision itself stays in the callers; this only drops repeat pushes
 * from components that read the same assignment during one render.
 */

export type SplitPushState = { view: string; tests: string[] };

export function nextSplitAssignment(
  state: SplitPushState,
  view: string,
  testId: string,
): { state: SplitPushState; emit: boolean } {
  if (state.view !== view) {
    return { state: { view, tests: [testId] }, emit: true };
  }
  if (state.tests.indexOf(testId) !== -1) return { state, emit: false };
  return { state: { view, tests: state.tests.concat(testId) }, emit: true };
}

let state: SplitPushState = { view: '', tests: [] };

export function claimSplitAssignment(view: string, testId: string): boolean {
  const next = nextSplitAssignment(state, view, testId);
  state = next.state;
  return next.emit;
}
