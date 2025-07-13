import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

export const openModal = trigger('openModal', [
  transition(':enter', [
    style({ opacity: 0.3, transform: 'translateY(16px)' }),
    animate('0.1s linear', style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
  transition(':leave', [
    animate(
      '0.1s ease-in',
      style({ opacity: 0, transform: 'translateY(-32px)' }),
    ),
  ]),
]);
