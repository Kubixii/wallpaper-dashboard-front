import { BehaviorSubject, ReplaySubject, startWith, tap } from 'rxjs';
import {
  Desktop,
  DesktopMode,
  GridCell,
} from '../../common/interfaces/desktop.schema';

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DesktopConfigService {
  private desktopMode = new BehaviorSubject<DesktopMode>(DesktopMode.DEFAULT);

  iconGrid = new ReplaySubject<GridCell[]>(1);

  requestDesktop = new ReplaySubject<void>(1);

  desktopMode$ = this.desktopMode.asObservable();

  desktopModeEnum = DesktopMode;

  iconSize: { width: number; height: number; multiplier: number } = {
    width: 0,
    height: 0,
    multiplier: 0,
  };

  changeDesktopMode(mode: DesktopMode): void {
    this.desktopMode.next(mode);
  }
}
