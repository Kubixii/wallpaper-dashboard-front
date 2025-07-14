import { Injectable, TemplateRef, inject } from '@angular/core';

import { ComponentType } from '@angular/cdk/portal';
import { PortalConfig } from '../components/portal/portal.schema';
import { PortalService } from '../components/portal/portal.service';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private portalService = inject(PortalService);

  open<Context = any, Return = any>(
    config: PortalConfig<Context, Return>,
  ): Promise<any> {
    return this.portalService.open(config);
  }
}
