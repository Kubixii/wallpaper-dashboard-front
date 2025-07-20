import {
  CdkDrag,
  CdkDragDrop,
  CdkDropList,
  Point,
} from '@angular/cdk/drag-drop';
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Subject } from 'rxjs';

import { DragEvent, GridCell } from '../../../common/interfaces/desktop.schema';
import { GridCellComponent } from '../../grid-cell/grid-cell.component';
import { IconGridConfigService } from '../../icon-grid/icon-grid-config.service';
import { appComponents } from '../../../app.config';
import { GridCellConfigService } from '../../grid-cell/grid-cell-config.service';

@Component({
  selector: 'wd-available-items',
  imports: [...appComponents, CdkDrag, GridCellComponent, CdkDropList],
  templateUrl: './available-items.component.html',
  styleUrl: './available-items.component.scss',
})
export class AvailableItemsComponent {
  private iconGridConfigService = inject(IconGridConfigService);

  private gridCellConfigService = inject(GridCellConfigService);

  protected isDragging = this.iconGridConfigService.isDragging$;

  protected items: WritableSignal<GridCell>[] = new Array(10)
    .fill(0)
    .map((_, i) =>
      signal({
        id: `${Math.random()}`,
        index: i,
        data: { icon: '', title: i.toString(), type: 'icon' },
        bottomRight: { x: 0, y: 0 },
        topLeft: { x: 0, y: 0 },
      }),
    );

  dragStarted(): void {
    this.isDragging.next(true);
  }

  dragDropped(
    icon: WritableSignal<GridCell<any>>,
    dropData: CdkDragDrop<any, any, any>,
  ): void {
    this.isDragging.next(false);
    this.gridCellConfigService.dragEventSubject.next({
      draggedElement: icon,
      releaseData: dropData,
      dragOrigin: 'sidebar',
    });
  }

  // checkBoundariesAndPlaceItem(
  //   data: {
  //     source: CdkDrag;
  //     event: MouseEvent | TouchEvent;
  //   },
  //   icon: GridCell,
  // ): void {
  //   // combineLatest([
  //   //   this.desktopConfigService.iconGrid,
  //   //   this.slideMenuConfigService.menuOpened$,
  //   // ])
  //   //   .pipe(take(1))
  //   //   .subscribe(([iconGrid, menuState]) => {
  //   //     if (!menuState) {
  //   //       this.iconGridConfigService.placeOnDesktop(
  //   //         iconGrid,
  //   //         this.snapToGrid,
  //   //         icon,
  //   //         data,
  //   //         'copy',
  //   //       );
  //   //     }
  //   //   });
  // }
}
