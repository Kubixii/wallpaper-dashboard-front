import { BehaviorSubject, ReplaySubject, Subject, take } from 'rxjs';
import { Injectable, InjectionToken, TemplateRef, inject } from '@angular/core';

import { ComponentType } from '@angular/cdk/portal';
import { MODAL_CONTEXT } from './portal.provider';

@Injectable({ providedIn: 'root' })
export class PortalService {
  private portalContent = new ReplaySubject<
    TemplateRef<any> | ComponentType<any> | null
  >();

  private portalVisible = new BehaviorSubject<boolean>(false);

  portalContent$ = this.portalContent.asObservable();

  portalVisible$ = this.portalVisible.asObservable();

  closePortalSubject = new Subject<['resolve' | 'reject', any]>();

  onCloseSubject = new ReplaySubject<void>();

  context = new BehaviorSubject<any>(undefined);

  open<Context = any, Return = any>(
    content: TemplateRef<any> | ComponentType<any>,
    context?: Context,
  ): Promise<any> {
    this.context.next(context);
    this.portalContent.next(content);
    this.portalVisible.next(true);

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
    this.portalVisible.next(false);
    this.portalContent.next(null);
  }
}
