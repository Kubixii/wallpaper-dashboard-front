import { ReplaySubject, delay, of, startWith, switchMap, tap } from 'rxjs';

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SlideMenuConfigService {
  private menuOpened = new ReplaySubject<boolean>(1);

  menuOpened$ = this.menuOpened.pipe(
    startWith(false),
    switchMap((state) => of(state).pipe(delay(state ? 30 : 0))),
  );

  setMenuState(state: boolean): void {
    this.menuOpened.next(state);
  }
}
