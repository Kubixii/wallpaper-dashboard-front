import { inject, Injectable, WritableSignal } from '@angular/core';
import {
  BoundingRect,
  DragEvent,
  GridCell,
} from '../../common/interfaces/desktop.schema';
import { SlideMenuConfigService } from '../slide-menu/slide-menu-config.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GridCellConfigService {
  private slideMenuConfigService = inject(SlideMenuConfigService);

  dragEventSubject = new Subject<DragEvent>();

  getBoundingRect(element: HTMLDivElement | undefined): BoundingRect {
    if (!element)
      return { topLeft: { x: 0, y: 0 }, bottomRight: { x: 0, y: 0 } };
    const rect = element.getBoundingClientRect();

    return {
      topLeft: { x: rect.left, y: rect.top },
      bottomRight: { x: rect.right, y: rect.bottom },
    };
  }

  checkBoundariesAndPlaceItem(
    dragEvent: DragEvent,
    cellItem: WritableSignal<GridCell<any>>,
  ): void {
    this.slideMenuConfigService.menuOpened;

    if (
      dragEvent.releaseData.dropPoint.x > cellItem()?.topLeft?.x - 16 &&
      dragEvent.releaseData.dropPoint.x < cellItem()?.bottomRight?.x + 16 &&
      dragEvent.releaseData.dropPoint.y > cellItem()?.topLeft?.y - 16 &&
      dragEvent.releaseData.dropPoint.y < cellItem()?.bottomRight?.y + 16
    ) {
      if (dragEvent.dragOrigin === 'sidebar') {
        cellItem.set({
          ...cellItem(),
          data: dragEvent.draggedElement().data,
        });
      }

      if (dragEvent.dragOrigin === 'desktop') {
        if (this.slideMenuConfigService.menuOpened())
          dragEvent.draggedElement.set({
            ...dragEvent.draggedElement(),
            data: { type: 'empty' },
          });
        else {
          switch (cellItem().data.type) {
            case 'empty': {
              const temp = {
                ...dragEvent.draggedElement(),
                data: cellItem().data,
              };

              cellItem.set({
                ...cellItem(),
                data: dragEvent.draggedElement().data,
              });

              dragEvent.draggedElement.set(temp);
              break;
            }
            case 'folder': {
              const cellItemTyped: GridCell<'folder'> = cellItem();

              if (
                cellItem().id === dragEvent.draggedElement().id ||
                dragEvent.draggedElement().data.type === 'folder'
              ) {
                break;
              }

              cellItem.set({
                ...cellItemTyped,
                data: {
                  ...cellItemTyped.data,
                  icons: [
                    ...cellItemTyped.data.icons,
                    dragEvent.draggedElement().data as any,
                  ],
                },
              });

              dragEvent.draggedElement.set({
                ...dragEvent.draggedElement(),
                data: { type: 'empty' },
              });
              break;
            }
          }
        }
      }
    }
  }
}
