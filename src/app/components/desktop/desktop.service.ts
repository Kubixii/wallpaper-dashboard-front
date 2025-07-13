import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';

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
      .pipe(
        catchError((err) => {
          console.log(err);
          return of({
            data: {
              desktopIcons: [],
              desktopInstancesAmount: 0,
              cellBaseWidth: 0,
              cellBaseHeight: 0,
              cellSizeMultiplier: 0,
            },
          });
        }),
        map((data) => data.data),
      );
  }
}
