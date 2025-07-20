import { BehaviorSubject, ReplaySubject, Subject, take } from 'rxjs';
import {
  ComponentRef,
  Injectable,
  Injector,
  createComponent,
} from '@angular/core';

import { PortalConfig } from './portal.schema';
import { app } from '../../../../main';
import { MODAL_CONTEXT } from './portal-context.provider';

@Injectable({ providedIn: 'root' })
export class PortalService {
  private portalContent = new ReplaySubject<ComponentRef<any>>();

  private portalVisible = new BehaviorSubject<boolean>(false);

  private hasBackdrop = new BehaviorSubject<boolean>(true);

  portalContent$ = this.portalContent.asObservable();

  portalVisible$ = this.portalVisible.asObservable();

  hasBackdrop$ = this.hasBackdrop.asObservable();

  closePortalSubject = new Subject<['resolve' | 'reject', any]>();

  onCloseSubject = new Subject<void>();

  open<Context = any, Return = any>(
    config: PortalConfig<Context, Return>,
  ): Promise<any> {
    this.portalVisible.next(true);

    setTimeout(() => {
      this.createPortalContent<Context, Return>(config);
    }, 0);

    if (!!config?.options)
      this.hasBackdrop.next(config.options?.backdrop ?? true);

    return new Promise((res, rej) => {
      this.closePortalSubject.pipe(take(1)).subscribe((data) => {
        if (data[0] === 'resolve') res(data[1]);
        else rej(data[1]);
        this.close();
      });
    });
  }

  private async createPortalContent<Context = any, Return = any>(
    config: PortalConfig<Context, Return>,
  ) {
    const injector = Injector.create([
      { provide: MODAL_CONTEXT, useValue: config.context },
    ]);

    const applicationRef = await app;

    const host = document.getElementsByClassName('portal-content')[0];

    const component = createComponent<any>(config.content, {
      elementInjector: injector,
      hostElement: host,
      environmentInjector: applicationRef.injector,
    });

    applicationRef.attachView(component.hostView);
    component.changeDetectorRef.detectChanges();
  }

  close(): void {
    this.onCloseSubject.next();
    setTimeout(() => {
      this.portalVisible.next(false);
    }, 0);
  }
}
