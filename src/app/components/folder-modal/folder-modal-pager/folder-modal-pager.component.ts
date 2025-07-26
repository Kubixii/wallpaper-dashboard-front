import { Component, computed, input } from '@angular/core';
import { IMAGES } from '../../../common/constants/images';
import { NgClass } from '@angular/common';

@Component({
  selector: 'wd-folder-modal-pager',
  imports: [NgClass],
  templateUrl: './folder-modal-pager.component.html',
  styleUrl: './folder-modal-pager.component.scss',
})
export class FolderModalPagerComponent {
  protected readonly IMAGES = IMAGES;

  cellsAmount = input.required<number>();

  window = input.required<HTMLDivElement>();

  height = input.required<number>();

  pages = computed(() => new Array(Math.ceil(this.cellsAmount() / 16)));

  protected currentPage = 0;

  slideUp(): void {
    if (this.currentPage - 1 < 0) return;

    this.currentPage = this.currentPage - 1;
    this.window().scrollTo({
      top: this.currentPage * this.height() - 8,
      behavior: 'smooth',
    });
  }

  slideDown(): void {
    if (this.currentPage + 1 > this.pages().length - 1) return;

    this.currentPage = this.currentPage + 1;
    this.window().scrollTo({
      top: this.currentPage * this.height() + 8,
      behavior: 'smooth',
    });
  }
}
