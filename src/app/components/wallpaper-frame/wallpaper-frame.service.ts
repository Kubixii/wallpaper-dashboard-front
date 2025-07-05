import { Observable, of } from 'rxjs';

import { Injectable } from '@angular/core';
import { imagesSrc } from '../../common/images';

@Injectable({
  providedIn: 'root',
})
export class WallpaperFrameService {
  protected readonly images = imagesSrc;

  getNextWallpaper(): Observable<string> {
    return of(
      this.images[Math.floor(Math.random() * (this.images.length - 1) + 1)]
    );
  }
}
