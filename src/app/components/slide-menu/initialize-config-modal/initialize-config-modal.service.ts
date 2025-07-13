import { Injectable, inject } from '@angular/core';

import { FormControl } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

export interface InitConfigForm {
  desktopInstances: FormControl<number>;
  cellSize: FormControl<number>;
}

export interface InitConfig {
  desktopInstances: number;
  cellSize: number;
}

@Injectable({
  providedIn: 'root',
})
export class InitializeConfigModalService {
  private http = inject(HttpClient);

  initializeConfig(config: InitConfig) {
    return this.http.post('http://localhost:3000/init-desktop-config', config);
  }
}
