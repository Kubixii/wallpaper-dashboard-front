import { Injectable, inject } from '@angular/core';
import { Observable, map, of, tap } from 'rxjs';

import { Desktop } from '../../common/interfaces/desktop.schema';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DesktopService {
  private http = inject(HttpClient);

  getDesktops(): Observable<Desktop> {
    return this.http
      .get<{
        code: number;
        message: string;
        data: Desktop;
      }>('http://localhost:3000/desktop-instances')
      .pipe(map((data) => data.data));
  }
}
