import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ENDPOINTS } from '../../../common/constants/endpoints';

@Injectable({
  providedIn: 'root',
})
export class AddIconModalService {
  private http = inject(HttpClient);

  uploadIcons(body: any): Observable<any> {
    return this.http.post<any>(ENDPOINTS.CREATE_AVAILABLE_ITEMS_MANUAL, body);
  }
}
