import { BehaviorSubject, Observable } from 'rxjs';
import { InjectionToken, inject } from '@angular/core';

import { PortalService } from './portal.service';

export interface ModalInstance {
  resolve: (returnValue?: any) => void;
  reject: (returnValue?: any) => void;
  onClose: Observable<void>;
}

export const MODAL_INSTANCE = new InjectionToken<ModalInstance>(
  'MODAL_INSTANCE',
  {
    providedIn: 'root',
    factory: () => {
      const portalService = inject(PortalService);

      return {
        resolve: (res) => {
          portalService.closePortalSubject.next(['resolve', res]);
        },
        reject: (res) => {
          portalService.closePortalSubject.next(['reject', res]);
        },
        onClose: portalService.onCloseSubject.asObservable(),
      };
    },
  },
);

export const MODAL_CONTEXT = new InjectionToken<Observable<any>>(
  'MODAL_CONTEXT',
  {
    providedIn: 'root',
    factory: () => {
      const portalService = inject(PortalService);
      return portalService.context.asObservable();
    },
  },
);
