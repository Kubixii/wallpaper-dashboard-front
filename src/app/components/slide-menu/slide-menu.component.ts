import { Component, HostListener, inject } from '@angular/core';
import { DesktopMode, GridCell } from '../../common/interfaces/desktop.schema';
import { map, switchMap, take, tap } from 'rxjs';

import { AvailableItemsComponent } from './available-items/available-items.component';
import { DesktopConfigService } from '../desktop/desktop-config.service';
import { DesktopService } from '../desktop/desktop.service';
import { InitializeConfigModalComponent } from './initialize-config-modal/initialize-config-modal.component';
import { ModalService } from '../../common/services/modal.service';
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

  private modalService = inject(ModalService);

  protected readonly DesktopMode = DesktopMode;

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  protected hasConfig$ = this.desktopConfigService.iconGrid.pipe(
    map((grid) => !!grid.length),
  );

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

  addFolder(): void {
    this.desktopConfigService.iconGrid.pipe(take(1)).subscribe((layout) => {
      layout.every((cell, index) => {
        if (cell.data.type === 'empty') {
          layout[index].data = {
            icon: '',
            type: 'folder',
            title: 'New folder',
            icons: [],
          };
          this.desktopConfigService.iconGrid.next(layout);
          return false;
        }
        return true;
      });
    });
  }

  openInitConfig(): void {
    this.modalService
      .open({ content: InitializeConfigModalComponent })
      .then(() => {
        this.desktopConfigService.requestDesktop.next();
      });
  }
}
