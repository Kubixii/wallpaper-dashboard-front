import { Injectable, TemplateRef, inject } from '@angular/core';

import { ComponentType } from '@angular/cdk/portal';
import { PortalService } from '../components/portal/portal.service';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private portalService = inject(PortalService);

  open<Context = any, Return = any>(
    modal: TemplateRef<any> | ComponentType<any>,
    context?: Context,
  ): Promise<any> {
    return this.portalService.open(modal, context);
  }
}
