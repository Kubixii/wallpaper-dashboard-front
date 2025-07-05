import { ReplaySubject, startWith } from 'rxjs';

import { DesktopMode } from '../../common/interfaces/desktop.schema';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DesktopConfigService {
  private desktopMode = new ReplaySubject<DesktopMode>(1);

  desktopMode$ = this.desktopMode.pipe(startWith('edit'));
}
