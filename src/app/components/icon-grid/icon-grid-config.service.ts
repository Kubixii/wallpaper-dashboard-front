import { BehaviorSubject, ReplaySubject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class IconGridConfigService {
  isDragging$ = new BehaviorSubject<boolean>(false);

  recalculateBounds = new ReplaySubject<void>(1);
}
