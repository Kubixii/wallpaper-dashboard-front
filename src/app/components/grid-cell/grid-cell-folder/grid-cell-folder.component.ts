import {
  Component,
  ElementRef,
  inject,
  input,
  WritableSignal,
} from '@angular/core';
import {
  DesktopMode,
  GridCell,
} from '../../../common/interfaces/desktop.schema';

import { FolderModalComponent } from '../../folder-modal/folder-modal.component';
import { ModalService } from '../../../common/services/modal.service';
import { IMAGES } from '../../../common/constants/images';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'wd-grid-cell-folder',
  imports: [JsonPipe],
  templateUrl: './grid-cell-folder.component.html',
  styleUrl: './grid-cell-folder.component.scss',
})
export class GridCellFolderComponent {
  private modalService = inject(ModalService);

  private elementRef = inject(ElementRef);

  protected readonly IMAGES = IMAGES;

  cellItem = input.required<WritableSignal<GridCell<'folder'>>>();

  desktopIndex = input<number>();

  desktopMode = input<DesktopMode>();

  protected readonly desktopModeEnum = DesktopMode;

  openFolder(): void {
    this.elementRef.nativeElement.blur();

    this.modalService
      .open({
        content: FolderModalComponent,
        context: { icon: this.cellItem(), desktopIndex: this.desktopIndex() },
        options: { backdrop: false },
      })
      .then(
        () => {},
        (err) => {
          console.log(err);
        },
      );
  }
}
