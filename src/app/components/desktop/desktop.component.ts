import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, OnInit, inject } from '@angular/core';
import { Desktop, DesktopMode } from '../../common/interfaces/desktop.schema';
import { ReplaySubject, startWith, switchMap, take } from 'rxjs';

import { DesktopConfigService } from './desktop-config.service';
import { DesktopService } from './desktop.service';
import { IconGridComponent } from '../icon-grid/icon-grid.component';
import { IconGridConfigService } from '../icon-grid/icon-grid-config.service';
import { appComponents } from '../../app.config';

@Component({
  selector: 'wd-desktop',
  standalone: true,
  imports: [...appComponents, IconGridComponent],
  templateUrl: './desktop.component.html',
  styleUrl: './desktop.component.scss',
})
export class DesktopComponent implements OnInit {
  private desktopService = inject(DesktopService);

  private desktopConfigService = inject(DesktopConfigService);

  private iconGridConfigService = inject(IconGridConfigService);

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  protected desktops: Desktop;

  protected draggedOnDesktop$ = new ReplaySubject<number>();

  protected desktopModeEnum = DesktopMode;

  protected iconsPerInstance: number;

  protected instancesHelperArr: number[];

  protected baseWidth = 25;

  protected baseHeight = 10;

  protected cellSizeMultiplier = 1;

  ngOnInit(): void {
    this.desktopConfigService.requestDesktop
      .pipe(
        startWith(null),
        switchMap(() => this.desktopService.getDesktops().pipe(take(1))),
      )
      .subscribe((desktops) => {
        if (desktops.desktopInstancesAmount) {
          this.instancesHelperArr = new Array(
            desktops.desktopInstancesAmount,
          ).fill(0);

          this.baseWidth = desktops.cellBaseWidth;
          this.baseHeight = desktops.cellBaseHeight;

          this.cellSizeMultiplier = desktops.cellSizeMultiplier;

          this.desktopConfigService.iconSize = {
            width: this.baseWidth,
            height: this.baseHeight,
            multiplier: this.cellSizeMultiplier,
          };

          this.iconsPerInstance =
            desktops.desktopIcons.length / desktops.desktopInstancesAmount;
          this.desktops = desktops;

          this.desktopConfigService.iconGrid.next(desktops.desktopIcons);

          this.iconGridConfigService.recalculateBounds.next();
        } else {
          this.desktopConfigService.iconGrid.next([]);
        }
      });
  }
}
