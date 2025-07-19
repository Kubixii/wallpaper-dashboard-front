import {
  AfterViewInit,
  Component,
  HostBinding,
  OnInit,
  inject,
  input,
} from '@angular/core';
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
import { DesktopMode, GridCell } from '../../common/interfaces/desktop.schema';

import { DesktopConfigService } from '../desktop/desktop-config.service';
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
    CdkDragPreview,
    CdkDropList,
    GridCellComponent,
  ],
  templateUrl: './icon-grid.component.html',
  styleUrl: './icon-grid.component.scss',
})
export class IconGridComponent implements OnInit, AfterViewInit {
  @HostBinding('style.gridTemplateRows') templateRows: string;

  @HostBinding('style.gridTemplateColumns') templateColumns: string;

  iconGrid = input<GridCell[]>();

  desktopIndex = input.required<number>();

  iconsPerInstance = input.required<number>();

  baseCellWidth = input.required<number>();

  baseCellHeight = input.required<number>();

  cellSizeMultiplier = input.required<number>();

  private snapToGrid = new ReplaySubject<void>(1);

  private iconGridConfigService = inject(IconGridConfigService);

  private slideMenuConfigService = inject(SlideMenuConfigService);

  private desktopConfigService = inject(DesktopConfigService);

  protected isDragging = this.iconGridConfigService.isDragging$;

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  protected desktopModeEnum = DesktopMode;

  snapToGrid$ = this.snapToGrid.pipe(
    startWith(null),
    map(() => ({ x: 0, y: 0 }) as Point),
  );

  protected initialLoading$ = new BehaviorSubject<boolean>(true);

  ngOnInit(): void {
    this.templateRows = `repeat(auto-fill, ${this.baseCellHeight() * this.cellSizeMultiplier()}px)`;
    this.templateColumns = `repeat(auto-fill, ${this.baseCellWidth() * this.cellSizeMultiplier()}px)`;
  }

  ngAfterViewInit(): void {
    const currIndex = this.desktopIndex() * this.iconsPerInstance();

    this.iconGridConfigService.recalculateBounds.subscribe(() => {
      const icons = (
        Array.from(
          document.getElementsByClassName('bounding-box'),
        ) as HTMLDivElement[]
      ).slice(currIndex, currIndex + this.iconsPerInstance());

      icons.map((cell: HTMLDivElement, index) => {
        this.desktopConfigService.iconGrid
          .pipe(take(1))
          .subscribe((icon: GridCell[]) => {
            this.iconGridConfigService.getBoundingRect(
              icon,
              this.desktopConfigService.iconGrid,
              currIndex + index,
              cell,
            );
          });
      });
    });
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
