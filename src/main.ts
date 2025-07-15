import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { bootstrapApplication } from '@angular/platform-browser';

export const app = bootstrapApplication(AppComponent, appConfig);

app.catch((err) => console.error(err));
