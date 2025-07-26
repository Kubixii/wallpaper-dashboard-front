import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ResponseSchema } from '../../../common/interfaces/backend.schema';
import { ENDPOINTS } from '../../../common/constants/endpoints';

@Injectable({
  providedIn: 'root',
})
export class AvailableItemsService {
  private http = inject(HttpClient);

  getAvailableItems(): Observable<ResponseSchema<any>> {
    return this.http.get<ResponseSchema<any>>(ENDPOINTS.GET_AVAILABLE_ITEMS);
  }
}
