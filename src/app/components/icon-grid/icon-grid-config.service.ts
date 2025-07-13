import { BehaviorSubject, ReplaySubject, take } from 'rxjs';
import {
  Desktop,
  GridCell,
  IconType,
} from '../../common/interfaces/desktop.schema';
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
          const tempIndex: IconType = iconGrid[icon.index].data as IconType;

          const tempFound: IconType = iconGrid[foundIndex].data as IconType;

          iconGrid[icon.index] = {
            ...iconGrid[icon.index],
            data: tempFound,
          };

          iconGrid[foundIndex] = {
            ...iconGrid[foundIndex],
            data: tempIndex,
          };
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
    index: number,
    element: HTMLDivElement,
    // shouldBound: boolean,
  ): void {
    // if (shouldBound)
    this.desktopConfigService.iconGrid
      .pipe(take(1))
      .subscribe((icon: GridCell[]) => {
        const rect = element.getBoundingClientRect();
        const temp = icon;

        icon[index].topLeft = { x: rect.left, y: rect.top };
        icon[index].bottomRight = { x: rect.right, y: rect.bottom };

        this.desktopConfigService.iconGrid.next(icon);
      });
  }
}
