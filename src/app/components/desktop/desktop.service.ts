import { Injectable, inject } from '@angular/core';
import { Observable, map, of, tap } from 'rxjs';

import { Desktop } from '../../common/interfaces/desktop.schema';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DesktopService {
  private http = inject(HttpClient);

  getDesktop(): Observable<Desktop[]> {
    return this.http
      .get<{ code: number; message: string; data: { instances: Desktop[] } }>(
        'http://localhost:3000/desktop-instances'
      )
      .pipe(map((data) => data.data.instances));
  }
}
