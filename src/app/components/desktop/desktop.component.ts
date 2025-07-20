import { Component, OnInit, inject, signal } from '@angular/core';
import {
  Desktop,
  DesktopMode,
  GridCell,
} from '../../common/interfaces/desktop.schema';
import { ReplaySubject, startWith, switchMap, take } from 'rxjs';

import { DesktopConfigService } from './desktop-config.service';
import { IconGridComponent } from '../icon-grid/icon-grid.component';
import { IconGridConfigService } from '../icon-grid/icon-grid-config.service';
import { appComponents } from '../../app.config';
import { DesktopService } from '../../common/services/api/desktop.service';

@Component({
  selector: 'wd-desktop',
  standalone: true,
  imports: [...appComponents, IconGridComponent],
  templateUrl: './desktop.component.html',
  styleUrl: './desktop.component.scss',
})
export class DesktopComponent implements OnInit {
  private desktopService = inject(DesktopService);

  private iconGridConfigService = inject(IconGridConfigService);

  protected desktopConfigService = inject(DesktopConfigService);

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  protected desktops: Desktop;

  protected draggedOnDesktop$ = new ReplaySubject<number>();

  protected desktopModeEnum = DesktopMode;

  protected desktopsAmountArr: number[];

  ngOnInit(): void {
    this.desktopConfigService.requestDesktop
      .pipe(
        startWith(null),
        switchMap(() => this.desktopService.getDesktops().pipe(take(1))),
      )
      .subscribe((desktops) => {
        if (desktops.desktopInstancesAmount) {
          this.desktopsAmountArr = new Array(
            desktops.desktopInstancesAmount,
          ).fill(0);

          this.desktopConfigService.desktopsMetadata.set({
            width: desktops.cellBaseWidth,
            height: desktops.cellBaseHeight,
            multiplier: desktops.cellSizeMultiplier,
            iconsPerInstance:
              desktops.desktopIcons.length / desktops.desktopInstancesAmount,
          });

          this.desktopConfigService.iconGrid = desktops.desktopIcons.map(
            (icon) => signal<GridCell>(icon),
          );

          this.iconGridConfigService.recalculateBounds.next();
        } else {
          this.desktopConfigService.iconGrid = [];
        }
      });
  }
}
