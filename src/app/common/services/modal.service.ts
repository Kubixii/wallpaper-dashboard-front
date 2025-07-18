import { Injectable, inject } from '@angular/core';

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
