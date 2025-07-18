import { ApplicationConfig } from '@angular/core';
import {
  AsyncPipe,
  JsonPipe,
  NgClass,
  NgComponentOutlet,
  NgStyle,
  NgTemplateOutlet,
  SlicePipe,
} from '@angular/common';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideAnimations(), provideHttpClient()],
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
