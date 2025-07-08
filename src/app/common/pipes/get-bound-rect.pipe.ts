import { Pipe, PipeTransform, inject } from '@angular/core';
import { Subject, take } from 'rxjs';

import { DesktopConfigService } from '../../components/desktop/desktop-config.service';
import { GridCell } from '../interfaces/desktop.schema';

@Pipe({
  name: 'getBoundRect',
})
export class GetBoundRectPipe implements PipeTransform {
  private desktopConfigService = inject(DesktopConfigService);

  transform(
    index: number,
    element: HTMLDivElement,
    shouldBound: boolean,
  ): void {
    if (shouldBound)
      this.desktopConfigService.iconGrid
        .pipe(take(1))
        .subscribe((icon: GridCell[]) => {
          const rect = element.getBoundingClientRect();
          const temp = icon;

          icon[index].topLeft = { x: rect.left, y: rect.top };
          icon[index].bottomRight = { x: rect.right, y: rect.bottom };
          icon[index].index = index;

          this.desktopConfigService.iconGrid.next(icon);
        });
  }
}
