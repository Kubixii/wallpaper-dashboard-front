import { Subject, map } from 'rxjs';

import { Component } from '@angular/core';
import { DesktopComponent } from './components/desktop/desktop.component';
import { PortalComponent } from './common/components/portal/portal.component';
import { RouterOutlet } from '@angular/router';
import { SlideMenuComponent } from './components/slide-menu/slide-menu.component';
import { WallpaperFrameComponent } from './components/wallpaper-frame/wallpaper-frame.component';
import { appComponents } from './app.config';

@Component({
  selector: 'wd-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [
    ...appComponents,
    DesktopComponent,
    WallpaperFrameComponent,
    SlideMenuComponent,
    PortalComponent,
  ],
})
export class AppComponent {}
