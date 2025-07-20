import { Component, computed, HostListener, inject } from '@angular/core';
import { DesktopMode } from '../../common/interfaces/desktop.schema';

import { AvailableItemsComponent } from './available-items/available-items.component';
import { DesktopConfigService } from '../desktop/desktop-config.service';
import { InitializeConfigModalComponent } from './initialize-config-modal/initialize-config-modal.component';
import { ModalService } from '../../common/services/modal.service';
import { SlideMenuConfigService } from './slide-menu-config.service';
import { appComponents } from '../../app.config';
import { SlideMenuService } from '../../common/services/api/slide-menu.service';

@Component({
  selector: 'wd-slide-menu',
  imports: [...appComponents, AvailableItemsComponent],
  templateUrl: './slide-menu.component.html',
  styleUrl: './slide-menu.component.scss',
})
export class SlideMenuComponent {
  @HostListener('mouseenter') onMouseEnter() {
    this.slideMenuConfigService.menuOpened.set(true);
  }

  @HostListener('mouseover') onMouseOver() {
    this.slideMenuConfigService.menuOpened.set(true);
  }

  @HostListener('mouseout') onMouseOut() {
    this.slideMenuConfigService.menuOpened.set(false);
  }

  private desktopConfigService = inject(DesktopConfigService);

  private slideMenuService = inject(SlideMenuService);

  private slideMenuConfigService = inject(SlideMenuConfigService);

  private modalService = inject(ModalService);

  protected readonly DesktopMode = DesktopMode;

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  protected hasConfig = computed(() => {
    const dummy = this.desktopConfigService.iconGrid[0]().index + 10;
    return this.desktopConfigService.iconGrid.length;
  });

  triggerEditMode(): void {
    this.desktopConfigService.changeDesktopMode(DesktopMode.EDIT);
  }

  saveLayout(): void {
    this.slideMenuService
      .saveDesktopLayout(this.desktopConfigService.iconGrid)
      .subscribe(() => {
        this.desktopConfigService.changeDesktopMode(DesktopMode.DEFAULT);
      });
  }

  cancelChanges(): void {
    this.desktopConfigService.requestDesktop.next();
    this.desktopConfigService.changeDesktopMode(DesktopMode.DEFAULT);
  }

  addFolder(): void {
    this.desktopConfigService.iconGrid.every((cell) => {
      if (cell().data.type === 'empty') {
        cell.set({
          ...cell(),
          data: {
            icon: '',
            type: 'folder',
            title: 'New folder',
            icons: [],
          },
        });
        return false;
      }
      return true;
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
