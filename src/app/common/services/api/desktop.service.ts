import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ENDPOINTS } from '../../constants/endpoints';
import { ResponseSchema } from '../../interfaces/backend.schema';
import { GridCell } from '../../interfaces/desktop.schema';

interface DesktopResponse {
  desktopIcons: GridCell[];
  desktopInstancesAmount: number;
  cellBaseWidth: number;
  cellBaseHeight: number;
  cellSizeMultiplier: number;
}

@Injectable({
  providedIn: 'root',
})
export class DesktopService {
  private http = inject(HttpClient);

  getDesktops(): Observable<DesktopResponse> {
    return this.http
      .get<ResponseSchema<DesktopResponse>>(ENDPOINTS.DESKTOP_INSTANCES)
      .pipe(map((data) => data.data));
  }
}
