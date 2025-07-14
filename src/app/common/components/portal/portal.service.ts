import { BehaviorSubject, ReplaySubject, Subject, take } from 'rxjs';
import { Injectable, InjectionToken, TemplateRef, inject } from '@angular/core';

import { ComponentType } from '@angular/cdk/portal';
import { MODAL_CONTEXT } from './portal.provider';
import { PortalConfig } from './portal.schema';

@Injectable({ providedIn: 'root' })
export class PortalService {
  private portalContent = new ReplaySubject<
    TemplateRef<any> | ComponentType<any> | null
  >();

  private portalVisible = new BehaviorSubject<boolean>(false);

  private hasBackdrop = new BehaviorSubject<boolean>(true);

  portalContent$ = this.portalContent.asObservable();

  portalVisible$ = this.portalVisible.asObservable();

  hasBackdrop$ = this.hasBackdrop.asObservable();

  closePortalSubject = new Subject<['resolve' | 'reject', any]>();

  onCloseSubject = new Subject<void>();

  context = new BehaviorSubject<any>(undefined);

  open<Context = any, Return = any>(
    config: PortalConfig<Context, Return>,
  ): Promise<any> {
    this.context.next(config.context);
    this.portalContent.next(config.content);
    this.portalVisible.next(true);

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

  close(): void {
    this.onCloseSubject.next();
    setTimeout(() => {
      this.portalContent.next(null);
      this.portalVisible.next(false);
    }, 0);
  }
}
