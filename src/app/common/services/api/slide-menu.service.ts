import { Injectable, Signal, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { HttpClient } from '@angular/common/http';
import { GridCell } from '../../interfaces/desktop.schema';
import { ENDPOINTS } from '../../constants/endpoints';

@Injectable({
  providedIn: 'root',
})
export class SlideMenuService {
  private http = inject(HttpClient);

  saveDesktopLayout(layout: Signal<GridCell>[]): Observable<unknown> {
    return this.http.post<unknown>(
      ENDPOINTS.SAVE_DESKTOP_LAYOUT,
      layout.map((cell) => ({
        id: cell().id,
        index: cell().index,
        data: cell().data,
      })),
    );
  }
}
