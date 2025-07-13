import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import {
  AsyncPipe,
  JsonPipe,
  NgClass,
  NgComponentOutlet,
  NgStyle,
  NgTemplateOutlet,
  SlicePipe,
} from '@angular/common';
import { RouterModule, provideRouter } from '@angular/router';

import { DesktopComponent } from './components/desktop/desktop.component';
import { IconGridComponent } from './components/icon-grid/icon-grid.component';
import { WallpaperFrameComponent } from './components/wallpaper-frame/wallpaper-frame.component';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideAnimations(), provideHttpClient()],
};

export const commonAngularComponents = [
  AsyncPipe,
  NgStyle,
  NgClass,
  JsonPipe,
  SlicePipe,
  NgTemplateOutlet,
  NgComponentOutlet,
];

export const appComponents = [...commonAngularComponents];
