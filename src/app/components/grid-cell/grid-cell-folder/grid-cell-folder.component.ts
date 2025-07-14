import {
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
} from '@angular/core';
import {
  DesktopMode,
  GridCell,
} from '../../../common/interfaces/desktop.schema';

import { FolderModalComponent } from '../../folder-modal/folder-modal.component';
import { ModalService } from '../../../common/services/modal.service';

@Component({
  selector: 'wd-grid-cell-folder',
  imports: [],
  templateUrl: './grid-cell-folder.component.html',
  styleUrl: './grid-cell-folder.component.scss',
})
export class GridCellFolderComponent {
  private modalService = inject(ModalService);

  private elementRef = inject(ElementRef);

  icon = input.required<GridCell<'folder'>>();

  desktopIndex = input<number>();

  desktopMode = input<DesktopMode>();

  protected readonly desktopModeEnum = DesktopMode;

  openFolder(): void {
    this.elementRef.nativeElement.blur();

    this.modalService
      .open({
        content: FolderModalComponent,
        context: { icon: this.icon(), desktopIndex: this.desktopIndex() },
        options: { backdrop: false },
      })
      .then(() => {});
  }
}
