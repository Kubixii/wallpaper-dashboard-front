import { Subject, map } from 'rxjs';

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WallpaperFrameComponent } from './components/wallpaper-frame/wallpaper-frame.component';
import { appComponents } from './app.config';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: appComponents,
})
export class AppComponent {}
