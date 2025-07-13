import { CdkDrag, CdkDropList, Point } from '@angular/cdk/drag-drop';
import { Component, inject } from '@angular/core';
import { ReplaySubject, combineLatest, map, startWith, take } from 'rxjs';

import { DesktopConfigService } from '../../desktop/desktop-config.service';
import { GridCell } from '../../../common/interfaces/desktop.schema';
import { GridCellComponent } from '../../grid-cell/grid-cell.component';
import { IconGridConfigService } from '../../icon-grid/icon-grid-config.service';
import { SlideMenuConfigService } from '../slide-menu-config.service';
import { appComponents } from '../../../app.config';

@Component({
  selector: 'wd-available-items',
  imports: [...appComponents, CdkDrag, GridCellComponent, CdkDropList],
  templateUrl: './available-items.component.html',
  styleUrl: './available-items.component.scss',
})
export class AvailableItemsComponent {
  private snapToGrid = new ReplaySubject<void>(1);

  private iconGridConfigService = inject(IconGridConfigService);

  private slideMenuConfigService = inject(SlideMenuConfigService);

  private desktopConfigService = inject(DesktopConfigService);

  protected snapToGrid$ = this.snapToGrid.pipe(
    startWith(null),
    map(() => ({ x: 0, y: 0 }) as Point),
  );

  protected isDragging = this.iconGridConfigService.isDragging$;

  protected items: GridCell[] = new Array(10).fill(0).map((_, i) => ({
    id: `${Math.random()}`,
    index: i,
    data: { icon: '', title: i.toString(), type: 'icon' },
    bottomRight: { x: 0, y: 0 },
    topLeft: { x: 0, y: 0 },
  }));

  checkBoundariesAndPlaceItem(
    data: {
      source: CdkDrag;
      event: MouseEvent | TouchEvent;
    },
    icon: GridCell,
  ): void {
    combineLatest([
      this.desktopConfigService.iconGrid,
      this.slideMenuConfigService.menuOpened$,
    ])
      .pipe(take(1))
      .subscribe(([iconGrid, menuState]) => {
        if (!menuState) {
          this.iconGridConfigService.placeOnDesktop(
            iconGrid,
            this.snapToGrid,
            icon,
            data,
            'copy',
          );
        }
      });
  }
}
