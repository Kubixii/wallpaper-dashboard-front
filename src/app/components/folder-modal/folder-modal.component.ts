import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  OnInit,
  inject,
} from '@angular/core';
import {
  MODAL_CONTEXT,
  MODAL_INSTANCE,
} from '../../common/components/portal/portal.provider';
import { Observable, take } from 'rxjs';

import { DesktopConfigService } from '../desktop/desktop-config.service';
import { GridCell } from '../../common/interfaces/desktop.schema';
import { openFolder } from '../../common/animations/open-folder';

@Component({
  selector: 'wd-folder-modal',
  imports: [],
  templateUrl: './folder-modal.component.html',
  styleUrl: './folder-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [openFolder],
})
export class FolderModalComponent implements OnInit {
  @HostBinding('style.left.px') left: number;

  @HostBinding('style.top.px') top: number;

  @HostBinding('style.width.px') width: number;

  @HostBinding('style.height.px') height: number;

  @HostBinding('@openFolder') openFolder = true;

  private desktopConfigService = inject(DesktopConfigService);

  instance = inject(MODAL_INSTANCE);

  context = inject<Observable<{ icon: GridCell<'folder'> }>>(MODAL_CONTEXT);

  ngOnInit(): void {
    this.getFolderSize();
    this.getOffset();
  }

  getFolderSize(): void {
    const { iconSize } = this.desktopConfigService;
    this.width = 4 * iconSize.width * iconSize.multiplier + 5 * 8;
    this.height = 4 * iconSize.height * iconSize.multiplier + 5 * 8;
  }

  getOffset(): void {
    this.context.subscribe((data) => {
      const { topLeft } = data.icon;
      const { iconSize } = this.desktopConfigService;

      this.left =
        topLeft.x + iconSize.width * iconSize.multiplier * 0.5 - this.width / 2;
      this.top =
        topLeft.y +
        iconSize.height * iconSize.multiplier * 0.5 -
        this.height / 2;
    });
  }
}
