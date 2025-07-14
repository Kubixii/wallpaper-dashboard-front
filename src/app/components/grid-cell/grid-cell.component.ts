import { BehaviorSubject, tap } from 'rxjs';
import {
  Component,
  HostBinding,
  OnInit,
  computed,
  inject,
  input,
} from '@angular/core';
import { DesktopMode, GridCell } from '../../common/interfaces/desktop.schema';

import { DesktopConfigService } from '../desktop/desktop-config.service';
import { GridCellFolderComponent } from './grid-cell-folder/grid-cell-folder.component';
import { GridCellIconComponent } from './grid-cell-icon/grid-cell-icon.component';
import { IconGridConfigService } from '../icon-grid/icon-grid-config.service';
import { appComponents } from '../../app.config';

@Component({
  selector: 'wd-grid-cell',
  imports: [...appComponents, GridCellIconComponent, GridCellFolderComponent],
  templateUrl: './grid-cell.component.html',
  styleUrl: './grid-cell.component.scss',
})
export class GridCellComponent implements OnInit {
  @HostBinding('style.height.px') height: number;

  @HostBinding('style.width.px') width: number;

  private iconGridConfig = inject(IconGridConfigService);

  icon = input.required<GridCell<any>>();

  cellType = input.required<'desktop' | 'sidebar'>();

  index = input.required<number>();

  desktopIndex = input<number>();

  baseCellWidth = input.required<number>();

  baseCellHeight = input.required<number>();

  cellSizeMultiplier = input.required<number>();

  desktopMode = input<DesktopMode>();

  protected isDragging$ = this.iconGridConfig.isDragging$;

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
    this.height = this.baseCellHeight() * this.cellSizeMultiplier();
    this.width = this.baseCellWidth() * this.cellSizeMultiplier();
  }
}
