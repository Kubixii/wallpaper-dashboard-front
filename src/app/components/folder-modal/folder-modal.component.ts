import { BehaviorSubject, Subject, Subscription, take } from 'rxjs';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostBinding,
  HostListener,
  OnDestroy,
  OnInit,
  WritableSignal,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MODAL_INSTANCE } from '../../common/components/portal/portal.provider';

import { DesktopConfigService } from '../desktop/desktop-config.service';
import { DesktopMode, GridCell } from '../../common/interfaces/desktop.schema';
import { appComponents } from '../../app.config';
import { translateFolder } from '../../common/animations/open-folder';
import { IMAGES } from '../../common/constants/images';
import { GridCellIconComponent } from '../grid-cell/grid-cell-icon/grid-cell-icon.component';
import { MODAL_CONTEXT } from '../../common/components/portal/portal-context.provider';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDragPreview,
  CdkDropList,
} from '@angular/cdk/drag-drop';
import { GridCellConfigService } from '../grid-cell/grid-cell-config.service';
import { IconGridConfigService } from '../icon-grid/icon-grid-config.service';
import { FolderModalPagerComponent } from './folder-modal-pager/folder-modal-pager.component';

@Component({
  selector: 'wd-folder-modal',
  imports: [
    ...appComponents,
    GridCellIconComponent,
    CdkDrag,
    CdkDragPreview,
    CdkDropList,
    FolderModalPagerComponent,
  ],
  templateUrl: './folder-modal.component.html',
  styleUrl: './folder-modal.component.scss',
  animations: [translateFolder],
})
export class FolderModalComponent implements OnInit, AfterViewInit, OnDestroy {
  @HostListener('wheel', ['$event'])
  onWheel(event: Event) {
    event.preventDefault();
  }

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

  folderWindow = viewChild<ElementRef<HTMLDivElement>>('folderWindow');

  private gridCellConfigService = inject(GridCellConfigService);

  private desktopConfigService = inject(DesktopConfigService);

  private iconGridConfigService = inject(IconGridConfigService);

  private folderBounds = {};

  private dropSuccessful$ = new Subject<boolean>();

  private sub: Subscription;

  instance = inject(MODAL_INSTANCE);

  context = inject<{
    icon: WritableSignal<GridCell<'folder'>>;
    desktopIndex: number;
  }>(MODAL_CONTEXT);

  protected cellHeight: number;

  protected cellWidth: number;

  protected readonly desktopModeEnum = DesktopMode;

  protected readonly IMAGES = IMAGES;

  protected isDragging = this.iconGridConfigService.isDragging$;

  protected isClosing$ = new BehaviorSubject<boolean>(false);

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  protected isFolderNameEdit$ = new BehaviorSubject<boolean>(false);

  protected wrapperHeight = computed(
    () =>
      Math.ceil(this.context.icon().data.icons.length / 16) * this.height + 32,
  );

  protected parsedIcons: any = signal({
    ...this.context.icon(),
    data: {
      ...this.context.icon().data,
      icons: this.context.icon().data.icons.map((icon, index) =>
        signal({
          id: `${index}`,
          index: index,
          data: icon,
          bottomRight: {
            x: 0,
            y: 0,
          },
          topLeft: { x: 0, y: 0 },
        }),
      ),
    },
  });

  ngOnInit(): void {
    this.getFolderSize();
    this.getOffset();

    const metadata = this.desktopConfigService.desktopsMetadata();
    this.cellHeight = metadata.height * metadata.multiplier;
    this.cellWidth = metadata.width * metadata.multiplier;

    this.instance.onClose.pipe(take(1)).subscribe(() => {
      this.isClosing$.next(true);
    });

    this.sub = this.dropSuccessful$.subscribe((successful) => {
      if (successful) this.instance.resolve();
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  ngAfterViewInit(): void {
    const elements = document.getElementsByClassName('cell');

    setTimeout(() => {
      Array.from(elements).forEach((element, index) => {
        this.parsedIcons().data.icons[index].set({
          ...this.parsedIcons().data.icons[index](),
          ...this.gridCellConfigService.getBoundingRect(
            element as HTMLDivElement,
          ),
        });
      });

      this.folderBounds = this.gridCellConfigService.getBoundingRect(
        this.folderWindow()?.nativeElement,
      );
    }, 300);
  }

  dragStarted(): void {
    this.isDragging.next(true);
  }

  dragDropped(
    icon: WritableSignal<GridCell<any>>,
    dropData: CdkDragDrop<any, any, any>,
  ): void {
    this.isDragging.next(false);
    this.gridCellConfigService.dragEventSubject.next({
      draggedElement: icon,
      releaseData: dropData,
      dragOrigin: 'folder',
      params: {
        folderBounds: this.folderBounds,
        folderIcons: this.parsedIcons().data.icons,
        folderElement: this.context.icon,
        dropSuccessful: this.dropSuccessful$,
      },
    });
  }

  getFolderSize(): void {
    const metadata = this.desktopConfigService.desktopsMetadata();
    this.width = 4 * metadata.width * metadata.multiplier + 5 * 8;
    this.height = 4 * metadata.height * metadata.multiplier + 5 * 8;
  }

  getOffset(): void {
    const { topLeft } = this.context.icon();
    const metadata = this.desktopConfigService.desktopsMetadata();

    this.left =
      topLeft.x + metadata.width * metadata.multiplier * 0.5 - this.width / 2;
    this.top =
      topLeft.y + metadata.height * metadata.multiplier * 0.5 - this.height / 2;

    const translate = { X: 0, Y: 0 };

    if (this.left < this.context.desktopIndex * 1920) {
      translate.X = this.context.desktopIndex * 1920 - this.left + 16;
    }

    if (this.left + this.width > (this.context.desktopIndex + 1) * 1920)
      translate.X = -(
        this.left +
        this.width -
        (this.context.desktopIndex + 1) * 1920 +
        16 +
        48
      );

    if (this.top < 0) translate.Y = this.top * -1 + 16;

    if (this.top + this.height > 1030)
      translate.Y = -(this.top + this.height - 1030 + 56);

    this.transform = `translate(${Math.floor(translate.X)}px,${Math.floor(translate.Y)}px)`;

    this.translateFolder.params = {
      ...this.translateFolder.params,
      translateX: Math.floor(translate.X),
      translateY: Math.floor(translate.Y),
    };
  }

  editName(): void {
    this.isFolderNameEdit$.next(true);
  }

  saveName(newName: string): void {
    this.context.icon.set({
      ...this.context.icon(),
      data: {
        ...this.context.icon().data,
        title: newName,
      },
    });

    this.isFolderNameEdit$.next(false);
  }
}
