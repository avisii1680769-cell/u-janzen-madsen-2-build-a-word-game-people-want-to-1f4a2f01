export function createRandom(seed = 1741) {
  let state = seed >>> 0;
  return () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
}
export const choose = (random, list) => list[Math.floor(random() * list.length)];
