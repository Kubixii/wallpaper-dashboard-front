import { AfterViewInit, Component, Input, inject, input } from '@angular/core';
import {
  BehaviorSubject,
  ReplaySubject,
  combineLatest,
  map,
  startWith,
  take,
} from 'rxjs';
import {
  CdkDrag,
  CdkDragPreview,
  CdkDropList,
  Point,
} from '@angular/cdk/drag-drop';
import {
  Desktop,
  DesktopMode,
  GridCell,
  Icon,
} from '../../common/interfaces/desktop.schema';

import { DesktopConfigService } from '../desktop/desktop-config.service';
import { DoubleClickDirective } from '../../common/directives/double-click.directive';
import { GetBoundRectPipe } from '../../common/pipes/get-bound-rect.pipe';
import { GridCellComponent } from '../grid-cell/grid-cell.component';
import { IconGridConfigService } from './icon-grid-config.service';
import { SlideMenuConfigService } from '../slide-menu/slide-menu-config.service';
import { appComponents } from '../../app.config';

@Component({
  selector: 'wd-icon-grid',
  standalone: true,
  imports: [
    ...appComponents,
    CdkDrag,
    GetBoundRectPipe,
    CdkDragPreview,
    CdkDropList,
    GridCellComponent,
    DoubleClickDirective,
  ],
  templateUrl: './icon-grid.component.html',
  styleUrl: './icon-grid.component.scss',
})
export class IconGridComponent {
  @Input()
  iconGrid: GridCell[];

  @Input()
  desktopIndex: number;

  @Input()
  iconsPerInstance: number;

  private snapToGrid = new ReplaySubject<void>(1);

  private iconGridConfigService = inject(IconGridConfigService);

  private slideMenuConfigService = inject(SlideMenuConfigService);

  desktopConfigService = inject(DesktopConfigService);

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  protected desktopModeEnum = DesktopMode;

  snapToGrid$ = this.snapToGrid.pipe(
    startWith(null),
    map(() => ({ x: 0, y: 0 }) as Point),
  );

  onClick(id: string): void {
    console.log(id);
  }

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
            'swap',
          );
        } else {
          this.iconGridConfigService.placeOnDesktop(
            iconGrid,
            this.snapToGrid,
            icon,
            data,
            'delete',
          );
        }
      });
  }
}
