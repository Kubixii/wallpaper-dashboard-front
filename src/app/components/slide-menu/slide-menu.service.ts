import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { GridCell } from '../../common/interfaces/desktop.schema';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SlideMenuService {
  private http = inject(HttpClient);

  saveDesktopLayout(layout: GridCell[]): Observable<unknown> {
    return this.http.post<unknown>(
      'http://localhost:3000/save-desktop-layout',
      layout.map((cell) => ({
        id: cell.id,
        index: cell.index,
        data: cell.data,
      })),
    );
  }
}
