import { BehaviorSubject, ReplaySubject } from 'rxjs';
import { DesktopMode, GridCell } from '../../common/interfaces/desktop.schema';

import { Injectable, signal, Signal, WritableSignal } from '@angular/core';

export interface DesktopsMetadata {
  width: number;
  height: number;
  multiplier: number;
  iconsPerInstance: number;
}

@Injectable({
  providedIn: 'root',
})
export class DesktopConfigService {
  private desktopMode = new BehaviorSubject<DesktopMode>(DesktopMode.DEFAULT);

  iconGrid: WritableSignal<GridCell>[] = [
    signal<GridCell>({
      id: '0',
      index: 0,
      topLeft: {
        x: 0,
        y: 0,
      },
      bottomRight: {
        x: 0,
        y: 0,
      },
      data: { type: 'empty' },
    }),
  ];

  requestDesktop = new ReplaySubject<void>(1);

  desktopMode$ = this.desktopMode.asObservable();

  desktopsMetadata: WritableSignal<DesktopsMetadata> = signal<DesktopsMetadata>(
    {
      width: 12,
      height: 10,
      multiplier: 5.8,
      iconsPerInstance: 1,
    },
  );

  changeDesktopMode(mode: DesktopMode): void {
    this.desktopMode.next(mode);
  }
}
