import { BehaviorSubject, ReplaySubject, Subject, take } from 'rxjs';
import { GridCell, IconType } from '../../common/interfaces/desktop.schema';
import { Injectable, inject } from '@angular/core';

import { CdkDrag } from '@angular/cdk/drag-drop';
import { DesktopConfigService } from '../desktop/desktop-config.service';

@Injectable({
  providedIn: 'root',
})
export class IconGridConfigService {
  private desktopConfigService = inject(DesktopConfigService);

  isDragging$ = new BehaviorSubject<boolean>(false);

  recalculateBounds = new ReplaySubject<void>(1);

  placeOnDesktop(
    iconGrid: GridCell[],
    snapToGrid: ReplaySubject<void>,
    icon: GridCell,
    data: {
      source: CdkDrag;
      event: MouseEvent | TouchEvent;
    },
    type: 'swap' | 'copy' | 'delete',
  ): void {
    snapToGrid.next();
    const foundIndex = iconGrid.findIndex(
      (icon: GridCell) =>
        (data.event as MouseEvent).clientX > icon?.topLeft?.x - 16 &&
        (data.event as MouseEvent).clientX < icon?.bottomRight?.x + 16 &&
        (data.event as MouseEvent).clientY > icon?.topLeft?.y - 16 &&
        (data.event as MouseEvent).clientY < icon?.bottomRight?.y + 16,
    );

    switch (type) {
      case 'swap': {
        if (foundIndex >= 0 && iconGrid[foundIndex].data.type === 'empty') {
          const tempIndex: IconType = iconGrid[icon.index].data;

          const tempFound: IconType = iconGrid[foundIndex].data;

          iconGrid[icon.index] = {
            ...iconGrid[icon.index],
            data: tempFound,
          };

          iconGrid[foundIndex] = {
            ...iconGrid[foundIndex],
            data: tempIndex,
          };
          break;
        }
        if (foundIndex >= 0 && iconGrid[foundIndex].data.type === 'folder') {
          console.log('wrzucanie do folderu');

          const tempIndex: IconType = iconGrid[icon.index].data;

          const tempFound: any = iconGrid[foundIndex].data;

          iconGrid[icon.index] = {
            ...iconGrid[icon.index],
            data: {
              type: 'empty',
            },
          };

          console.log(tempFound, icon);

          iconGrid[foundIndex] = {
            ...iconGrid[foundIndex],
            data: {
              ...tempFound,
              icons: [...tempFound.icons, tempIndex],
            } as any,
          };
          break;
        }
        break;
      }
      case 'copy': {
        if (foundIndex >= 0 && iconGrid[foundIndex].data.type === 'empty') {
          const tempIndex: IconType = iconGrid[icon.index].data as IconType;

          iconGrid[foundIndex] = {
            ...iconGrid[foundIndex],
            data: icon.data,
          };
        }
        break;
      }
      case 'delete': {
        iconGrid[icon.index] = {
          ...iconGrid[icon.index],
          data: {
            type: 'empty',
          },
        };
        break;
      }
      default: {
      }
    }
    this.desktopConfigService.iconGrid.next(iconGrid);
  }

  getBoundingRect(
    grid: any[],
    setGrid: Subject<any>,
    index: number,
    element: HTMLDivElement,
  ): void {
    const rect = element.getBoundingClientRect();

    grid[index].topLeft = { x: rect.left, y: rect.top };
    grid[index].bottomRight = { x: rect.right, y: rect.bottom };

    setGrid.next(grid);
  }
}
