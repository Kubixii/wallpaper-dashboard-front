import {
  Component,
  ElementRef,
  HostBinding,
  HostListener,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { IMAGES } from '../../constants/images';

@Component({
  selector: 'wd-upload-file',
  imports: [],
  templateUrl: './upload-file.component.html',
  styleUrl: './upload-file.component.scss',
})
export class UploadFileComponent {
  fileDrop = viewChild<ElementRef<HTMLInputElement>>('fileDrop');

  @HostBinding('class.hover') get fileDraggedOver(): boolean {
    return this.fileDragged();
  }

  @HostListener('click', ['$event']) onClick(event: Event) {
    this.fileDrop()?.nativeElement.click();
  }

  @HostListener('dragover', ['$event'])
  onDragOver(event: Event) {
    event.preventDefault();
    event.stopPropagation();

    this.fileDragged.set(true);
  }

  @HostListener('dragleave', ['$event']) onDragLeave(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.fileDragged.set(false);
  }

  @HostListener('drop', ['$event']) onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.fileDragged.set(false);

    if (event.dataTransfer) this.files.emit(event.dataTransfer.files);
  }

  protected readonly IMAGES = IMAGES;

  fileDragged = signal<boolean>(false);

  files = output<FileList>();

  handleFileDrop(event: any): void {
    if (event.target) this.files.emit(event.target.files);
  }
}
