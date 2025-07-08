import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, OnInit, inject } from '@angular/core';
import { Desktop, DesktopMode } from '../../common/interfaces/desktop.schema';
import { ReplaySubject, startWith, switchMap, take } from 'rxjs';

import { DesktopConfigService } from './desktop-config.service';
import { DesktopService } from './desktop.service';
import { IconGridComponent } from '../icon-grid/icon-grid.component';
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

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  protected desktops: Desktop;

  protected draggedOnDesktop$ = new ReplaySubject<number>();

  protected desktopModeEnum = DesktopMode;

  protected cursor = 0;

  protected iconsPerInstance: number;

  protected instancesHelperArr: number[];

  ngOnInit(): void {
    this.desktopConfigService.requestDesktop
      .pipe(
        startWith(null),
        switchMap(() => this.desktopService.getDesktops().pipe(take(1))),
      )
      .subscribe((desktops) => {
        this.instancesHelperArr = new Array(
          desktops.desktopInstancesAmount,
        ).fill(0);

        this.iconsPerInstance =
          desktops.desktopIcons.length / desktops.desktopInstancesAmount;
        this.desktops = desktops;

        this.desktopConfigService.iconGrid.next(desktops.desktopIcons);
      });
  }
}
