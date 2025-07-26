import { Component, HostListener, inject } from '@angular/core';
import { DesktopMode } from '../../common/interfaces/desktop.schema';

import { AvailableItemsComponent } from './available-items/available-items.component';
import { DesktopConfigService } from '../desktop/desktop-config.service';
import { InitializeConfigModalComponent } from './initialize-config-modal/initialize-config-modal.component';
import { ModalService } from '../../common/services/modal.service';
import { SlideMenuConfigService } from './slide-menu-config.service';
import { appComponents } from '../../app.config';
import { SlideMenuService } from '../../common/services/api/slide-menu.service';
import { IMAGES } from '../../common/constants/images';
import { ButtonDirective } from '../../common/directives/button/button.directive';
import { AddIconModalComponent } from './add-icon-modal/add-icon-modal.component';

@Component({
  selector: 'wd-slide-menu',
  imports: [...appComponents, AvailableItemsComponent, ButtonDirective],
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

  private slideMenuService = inject(SlideMenuService);

  private slideMenuConfigService = inject(SlideMenuConfigService);

  private modalService = inject(ModalService);

  protected desktopConfigService = inject(DesktopConfigService);

  protected readonly DesktopMode = DesktopMode;

  protected readonly IMAGES = IMAGES;

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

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

  openAddFileModal(): void {
    this.modalService.open({ content: AddIconModalComponent });
  }
}
