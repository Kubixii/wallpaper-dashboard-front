import { TemplateRef, Type } from '@angular/core';

import { ComponentType } from '@angular/cdk/portal';

export interface PortalConfig<Context = any, Return = any> {
  content: Type<any>;
  context?: Context;
  options?: {
    backdrop?: boolean;
  };
}
