import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

export const translateFolder = trigger('translateFolder', [
  transition(
    ':enter',
    [
      style({
        opacity: 0,
        transform: 'translate(0px,0px)',
      }),
      animate(
        '0.2s ease-in',
        style({
          opacity: 1,
          transform: 'translate({{translateX}}px,{{translateY}}px)',
        }),
      ),
    ],
    { params: { translateX: 0, translateY: 0 } },
  ),
  transition(
    ':leave',
    [
      style({
        opacity: 1,
        transform: 'translate({{translateX}}px,{{translateY}}px)',
      }),
      animate(
        '0.1s ease-in',
        style({
          opacity: 0,
          transform: 'translate(0px,0px)',
        }),
      ),
    ],
    { params: { translateX: 0, translateY: 0 } },
  ),
]);
