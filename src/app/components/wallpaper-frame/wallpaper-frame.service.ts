import { Injectable, inject } from '@angular/core';
import { Observable, map, of } from 'rxjs';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class WallpaperFrameService {
  private http = inject(HttpClient);

  getNextWallpaper(): Observable<string> {
    return this.http
      .get('http://localhost:3000/wallpaper')
      .pipe(
        map((res: any) => `http://localhost:3000${res.data.wallpaperPath}`),
      );
  }
}
