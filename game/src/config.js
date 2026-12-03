export const WIDTH = 1280;
export const HEIGHT = 720;
export const TARGET = 150;
export const ROUND_SECONDS = 90;
export const LANES = 5;
export const FIELD = { x: 54, y: 164, w: 806, h: 350, catchY: 493 };
export const laneX = lane => FIELD.x + (lane + .5) * FIELD.w / LANES;
export const BUTTONS = {
  start: {x: 94,y: 565,w: 354,h: 62},
  submit: {x: 650,y: 568,w: 192,h: 62},
  restart: {x: 480,y: 564,w: 320,h: 62},
  pause: {x: 1090,y: 45,w: 65,h: 44},
  mute: {x: 1167,y: 45,w: 65,h: 44},
};
