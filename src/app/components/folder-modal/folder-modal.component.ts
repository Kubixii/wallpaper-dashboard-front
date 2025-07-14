import { BehaviorSubject, Observable, take } from 'rxjs';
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

import { DesktopConfigService } from '../desktop/desktop-config.service';
import { GridCell } from '../../common/interfaces/desktop.schema';
import { appComponents } from '../../app.config';
import { translateFolder } from '../../common/animations/open-folder';

@Component({
  selector: 'wd-folder-modal',
  imports: [...appComponents],
  templateUrl: './folder-modal.component.html',
  styleUrl: './folder-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [translateFolder],
})
export class FolderModalComponent implements OnInit {
  @HostBinding('style.left.px') left: number;

  @HostBinding('style.top.px') top: number;

  @HostBinding('style.width.px') width: number;

  @HostBinding('style.height.px') height: number;

  @HostBinding('style.transform') transform: string;

  @HostBinding('@translateFolder') translateFolder = {
    value: true,
    params: {
      translateX: 0,
      translateY: 0,
    },
  };

  private desktopConfigService = inject(DesktopConfigService);

  instance = inject(MODAL_INSTANCE);

  context =
    inject<Observable<{ icon: GridCell<'folder'>; desktopIndex: number }>>(
      MODAL_CONTEXT,
    );

  protected isClosing$ = new BehaviorSubject<boolean>(false);

  ngOnInit(): void {
    this.getFolderSize();
    this.getOffset();

    this.instance.onClose.pipe(take(1)).subscribe(() => {
      this.isClosing$.next(true);
    });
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

      console.log(data);

      this.left =
        topLeft.x + iconSize.width * iconSize.multiplier * 0.5 - this.width / 2;
      this.top =
        topLeft.y +
        iconSize.height * iconSize.multiplier * 0.5 -
        this.height / 2;

      const translate = { X: 0, Y: 0 };

      if (this.left - this.width < data.desktopIndex * 1920) {
        translate.X = 1920 - this.left + 8;
      }

      if (this.left + this.width > (data.desktopIndex + 1) * 1920)
        translate.X = -(this.left + this.width - 1920 + 8);

      if (this.top < 0) translate.Y = this.top * -1 + 8;

      if (this.top + this.height > 1030)
        translate.Y = -(this.top + this.height - 1030 + 8);

      this.transform = `translate(${Math.floor(translate.X)}px,${Math.floor(translate.Y)}px)`;

      this.translateFolder.params = {
        ...this.translateFolder.params,
        translateX: Math.floor(translate.X),
        translateY: Math.floor(translate.Y),
      };
    });
  }
}
