import {
  Component,
  InjectionToken,
  OnInit,
  TemplateRef,
  inject,
} from '@angular/core';
import { Observable, map, of, switchMap, take, tap } from 'rxjs';

import { ComponentType } from '@angular/cdk/portal';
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

  protected portalContent$: Observable<any> =
    this.portalService.portalContent$.pipe(
      switchMap((c) => {
        if (c instanceof TemplateRef) return of(['template', c]);
        else return of(['component', c]);
      }),
    );

  protected isVisible$ = this.portalService.portalVisible$;

  protected hasBackdrop$ = this.portalService.hasBackdrop$;

  close(): void {
    this.portalService.closePortalSubject.next(['resolve', undefined]);
  }
}
