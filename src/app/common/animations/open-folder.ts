import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

export const openFolder = trigger('openFolder', [
  transition(':enter', [
    style({ opacity: 0, transform: 'scale(0)' }),
    animate('0.2s ease-in', style({ opacity: 1, transform: 'scale(1)' })),
  ]),
  transition(':leave', [
    animate('0.1s ease-in', style({ opacity: 0, transform: 'scale(1)' })),
  ]),
]);
