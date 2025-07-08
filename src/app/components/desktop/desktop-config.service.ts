import {
  Desktop,
  DesktopMode,
  GridCell,
} from '../../common/interfaces/desktop.schema';
import { ReplaySubject, startWith } from 'rxjs';

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DesktopConfigService {
  private desktopMode = new ReplaySubject<DesktopMode>(1);

  iconGrid = new ReplaySubject<GridCell[]>(1);

  requestDesktop = new ReplaySubject<void>(1);

  desktopMode$ = this.desktopMode.pipe(startWith(DesktopMode.DEFAULT));

  desktopModeEnum = DesktopMode;

  changeDesktopMode(mode: DesktopMode): void {
    this.desktopMode.next(mode);
  }
}
