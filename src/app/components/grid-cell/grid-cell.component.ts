import { BehaviorSubject, tap } from 'rxjs';
import { Component, inject, input } from '@angular/core';
import { DesktopMode, GridCell } from '../../common/interfaces/desktop.schema';

import { DesktopConfigService } from '../desktop/desktop-config.service';
import { IconGridConfigService } from '../icon-grid/icon-grid-config.service';
import { appComponents } from '../../app.config';

@Component({
  selector: 'wd-grid-cell',
  imports: [...appComponents],
  templateUrl: './grid-cell.component.html',
  styleUrl: './grid-cell.component.scss',
})
export class GridCellComponent {
  private iconGridConfig = inject(IconGridConfigService);

  icon = input.required<GridCell>();

  index = input.required<number>();

  desktopMode = input<DesktopMode>();

  protected isDragging$ = this.iconGridConfig.isDragging$;

  protected readonly DesktopMode = DesktopMode;
}
