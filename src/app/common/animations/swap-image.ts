import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

export const fade = trigger('fade', [
  state(
    'visible',
    style({
      backgroundImage: 'url({{prevWallpaper}})',
      opacity: 1,
    }),
    { params: { prevWallpaper: null } },
  ),
  state(
    'hidden',
    style({
      backgroundImage: 'url({{prevWallpaper}})',
      opacity: 0,
      filter: 'blur(50px)',
    }),
    { params: { prevWallpaper: null } },
  ),
  transition(
    'hidden => visible',
    style({
      backgroundImage: 'url({{prevWallpaper}})',
      opacity: 1,
    }),
    { params: { prevWallpaper: null } },
  ),
  transition('visible => hidden', animate('1750ms ease-in-out')),
]);
