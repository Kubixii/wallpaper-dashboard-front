import { animateChild, query, transition, trigger } from '@angular/animations';

export const dumbPortal = trigger('dumbPortal', [
  transition('* => void', [query('@*', [animateChild()], { optional: true })]),
]);
