import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SlideMenuConfigService {
  menuOpened = signal<boolean>(false);
}
