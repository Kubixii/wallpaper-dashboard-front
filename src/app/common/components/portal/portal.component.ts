import {
  Component,
  inject,
} from '@angular/core';

import { PortalService } from './portal.service';
import { appComponents } from '../../../app.config';
import { dumbPortal } from '../../animations/dumb-portal';

@Component({
  selector: 'wd-portal',
  imports: [...appComponents],
  templateUrl: './portal.component.html',
  styleUrl: './portal.component.scss',
  animations: [dumbPortal],
})
export class PortalComponent {
  private portalService = inject(PortalService);

  protected isVisible$ = this.portalService.portalVisible$;

  protected hasBackdrop$ = this.portalService.hasBackdrop$;

  close(): void {
    this.portalService.closePortalSubject.next(['resolve', undefined]);
  }
}
