import { BehaviorSubject, ReplaySubject } from 'rxjs';
import {
  Desktop,
  GridCell,
  Icon,
} from '../../common/interfaces/desktop.schema';
import { Injectable, inject } from '@angular/core';

import { CdkDrag } from '@angular/cdk/drag-drop';
import { DesktopConfigService } from '../desktop/desktop-config.service';

@Injectable({
  providedIn: 'root',
})
export class IconGridConfigService {
  private desktopConfigService = inject(DesktopConfigService);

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
        (data.event as MouseEvent).clientX > icon?.topLeft?.x - 8 &&
        (data.event as MouseEvent).clientX < icon?.bottomRight?.x + 8 &&
        (data.event as MouseEvent).clientY > icon?.topLeft?.y - 8 &&
        (data.event as MouseEvent).clientY < icon?.bottomRight?.y + 8,
    );

    switch (type) {
      case 'swap': {
        if (foundIndex >= 0 && iconGrid[foundIndex].data.title === '') {
          const tempIndex: Icon = iconGrid[icon.index].data as Icon;

          const tempFound: Icon = iconGrid[foundIndex].data as Icon;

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
        if (foundIndex >= 0 && iconGrid[foundIndex].data.title === '') {
          const tempIndex: Icon = iconGrid[icon.index].data as Icon;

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
            icon: '',
            title: '',
          },
        };
        break;
      }
      default: {
      }
    }
    this.desktopConfigService.iconGrid.next(iconGrid);
  }
}
