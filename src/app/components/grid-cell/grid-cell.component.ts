import {
  AfterViewInit,
  Component,
  ElementRef,
  HostBinding,
  OnDestroy,
  OnInit,
  WritableSignal,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { DesktopMode, GridCell } from '../../common/interfaces/desktop.schema';

import { GridCellFolderComponent } from './grid-cell-folder/grid-cell-folder.component';
import { GridCellIconComponent } from './grid-cell-icon/grid-cell-icon.component';
import { IconGridConfigService } from '../icon-grid/icon-grid-config.service';
import { appComponents } from '../../app.config';
import { DesktopConfigService } from '../desktop/desktop-config.service';
import { GridCellConfigService } from './grid-cell-config.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'wd-grid-cell',
  imports: [...appComponents, GridCellIconComponent, GridCellFolderComponent],
  templateUrl: './grid-cell.component.html',
  styleUrl: './grid-cell.component.scss',
})
export class GridCellComponent implements OnInit, AfterViewInit, OnDestroy {
  @HostBinding('style.height.px') height: number;

  @HostBinding('style.width.px') width: number;

  private iconGridConfigService = inject(IconGridConfigService);

  private desktopConfigService = inject(DesktopConfigService);

  private gridCellConfigService = inject(GridCellConfigService);

  private boundingBox = viewChild<ElementRef<HTMLDivElement>>('boundingBox');

  private sub = new Subscription();

  cellItem = input.required<WritableSignal<GridCell<any>>>();

  desktopIndex = input<number>();

  desktopMode = input<DesktopMode>();

  protected isDragging$ = this.iconGridConfigService.isDragging$;

  protected readonly desktopModeEnum = DesktopMode;

  protected hoverThresholdPosition = computed(() => {
    const offset = 6;

    return {
      width: `${this.width + offset}px`,
      height: `${this.height + offset}px`,
      transform: `translate(-${offset / 2}px,-${offset / 2}px)`,
    };
  });

  ngOnInit(): void {
    const metadata = this.desktopConfigService.desktopsMetadata();
    this.height = metadata.height * metadata.multiplier;
    this.width = metadata.width * metadata.multiplier;

    this.sub.add(
      this.gridCellConfigService.dragEventSubject?.subscribe((data) => {
        this.gridCellConfigService.checkBoundariesAndPlaceItem(
          data,
          this.cellItem(),
        );
      }),
    );
  }

  ngAfterViewInit(): void {
    this.iconGridConfigService.recalculateBounds.subscribe(() => {
      setTimeout(() => {
        this.cellItem().set({
          ...this.cellItem()(),
          ...this.gridCellConfigService.getBoundingRect(
            this.boundingBox()?.nativeElement,
          ),
        });
      }, 0);
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
