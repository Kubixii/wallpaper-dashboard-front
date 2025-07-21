import { Component, input, WritableSignal } from '@angular/core';
import {
  DesktopMode,
  GridCell,
} from '../../../common/interfaces/desktop.schema';

import { DoubleClickDirective } from '../../../common/directives/double-click.directive';
import { appComponents } from '../../../app.config';

@Component({
  selector: 'wd-grid-cell-icon',
  imports: [...appComponents, DoubleClickDirective],
  templateUrl: './grid-cell-icon.component.html',
  styleUrl: './grid-cell-icon.component.scss',
})
export class GridCellIconComponent {
  cellItem = input.required<WritableSignal<GridCell<'icon'>>>();

  desktopMode = input<DesktopMode>();

  isInFolder = input<boolean>(false);

  protected readonly desktopModeEnum = DesktopMode;

  onClick(): void {
    console.log(this.cellItem());
  }
}
