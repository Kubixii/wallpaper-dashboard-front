import { Component, HostListener, inject } from '@angular/core';
import { switchMap, take } from 'rxjs';

import { AvailableItemsComponent } from './available-items/available-items.component';
import { DesktopConfigService } from '../desktop/desktop-config.service';
import { DesktopMode } from '../../common/interfaces/desktop.schema';
import { DesktopService } from '../desktop/desktop.service';
import { SlideMenuConfigService } from './slide-menu-config.service';
import { SlideMenuService } from './slide-menu.service';
import { appComponents } from '../../app.config';

@Component({
  selector: 'wd-slide-menu',
  imports: [...appComponents, AvailableItemsComponent],
  templateUrl: './slide-menu.component.html',
  styleUrl: './slide-menu.component.scss',
})
export class SlideMenuComponent {
  @HostListener('mouseenter') onMouseEnter() {
    this.slideMenuConfigService.setMenuState(true);
  }

  @HostListener('mouseover') onMouseOver() {
    this.slideMenuConfigService.setMenuState(true);
  }

  @HostListener('mouseout') onMouseOut() {
    this.slideMenuConfigService.setMenuState(false);
  }

  private desktopConfigService = inject(DesktopConfigService);

  private slideMenuService = inject(SlideMenuService);

  private slideMenuConfigService = inject(SlideMenuConfigService);

  protected readonly DesktopMode = DesktopMode;

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  triggerEditMode(): void {
    this.desktopConfigService.changeDesktopMode(DesktopMode.EDIT);
  }

  saveLayout(): void {
    this.desktopConfigService.iconGrid
      .pipe(
        take(1),
        switchMap((grid) => this.slideMenuService.saveDesktopLayout(grid)),
      )
      .subscribe(() => {
        this.desktopConfigService.changeDesktopMode(DesktopMode.DEFAULT);
      });
  }

  cancelChanges(): void {
    this.desktopConfigService.requestDesktop.next();
    this.desktopConfigService.changeDesktopMode(DesktopMode.DEFAULT);
  }
}
