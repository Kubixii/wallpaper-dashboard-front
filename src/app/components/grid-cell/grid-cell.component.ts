import { AfterViewInit, Component, inject, input } from '@angular/core';

import { BehaviorSubject } from 'rxjs';
import { DesktopConfigService } from '../desktop/desktop-config.service';
import { GetBoundRectPipe } from '../../common/pipes/get-bound-rect.pipe';
import { GridCell } from '../../common/interfaces/desktop.schema';
import { appComponents } from '../../app.config';

@Component({
  selector: 'wd-grid-cell',
  imports: [...appComponents, GetBoundRectPipe],
  templateUrl: './grid-cell.component.html',
  styleUrl: './grid-cell.component.scss',
})
export class GridCellComponent implements AfterViewInit {
  icon = input.required<GridCell>();

  index = input.required<number>();

  protected initialLoading$ = new BehaviorSubject<boolean>(true);

  protected desktopConfigService = inject(DesktopConfigService);

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  ngAfterViewInit(): void {
    this.initialLoading$.next(false);
  }
}
