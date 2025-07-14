import { ComponentType } from '@angular/cdk/portal';
import { TemplateRef } from '@angular/core';

export interface PortalConfig<Context = any, Return = any> {
  content: TemplateRef<any> | ComponentType<any>;
  context?: Context;
  options?: {
    backdrop?: boolean;
  };
}
