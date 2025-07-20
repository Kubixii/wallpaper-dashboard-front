import {
  Component,
  HostBinding,
  OnInit,
  WritableSignal,
  effect,
  inject,
  input,
} from '@angular/core';
import { BehaviorSubject, ReplaySubject, map, startWith } from 'rxjs';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDragPreview,
  CdkDropList,
  Point,
} from '@angular/cdk/drag-drop';
import { DesktopMode, GridCell } from '../../common/interfaces/desktop.schema';

import { DesktopConfigService } from '../desktop/desktop-config.service';
import { GridCellComponent } from '../grid-cell/grid-cell.component';
import { IconGridConfigService } from './icon-grid-config.service';
import { appComponents } from '../../app.config';
import { GridCellConfigService } from '../grid-cell/grid-cell-config.service';
import { SlideMenuConfigService } from '../slide-menu/slide-menu-config.service';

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
export class IconGridComponent implements OnInit {
  @HostBinding('style.gridTemplateRows') templateRows: string;

  @HostBinding('style.gridTemplateColumns') templateColumns: string;

  iconGrid = input<WritableSignal<GridCell>[]>();

  desktopIndex = input.required<number>();

  private gridCellConfigService = inject(GridCellConfigService);

  private iconGridConfigService = inject(IconGridConfigService);

  private snapToGrid = new ReplaySubject<void>(1);

  protected slideMenuConfigService = inject(SlideMenuConfigService);

  protected desktopConfigService = inject(DesktopConfigService);

  protected isDragging = this.iconGridConfigService.isDragging$;

  protected desktopModeEnum = DesktopMode;

  snapToGrid$ = this.snapToGrid.pipe(
    startWith(null),
    map(() => ({ x: 0, y: 0 }) as Point),
  );

  protected initialLoading$ = new BehaviorSubject<boolean>(true);

  constructor() {
    effect(() => {
      document.documentElement.style.setProperty(
        '--destroy-icon',
        this.slideMenuConfigService.menuOpened() ? 'flex' : 'none',
      );
    });
  }

  ngOnInit(): void {
    const metadata = this.desktopConfigService.desktopsMetadata();
    this.templateRows = `repeat(auto-fill, ${metadata.height * metadata.multiplier}px)`;
    this.templateColumns = `repeat(auto-fill, ${metadata.width * metadata.multiplier}px)`;
  }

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
      dragOrigin: 'desktop',
    });
  }
}
