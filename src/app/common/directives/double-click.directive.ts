import { Directive, HostListener, output } from '@angular/core';

@Directive({
  selector: '[wdDoubleClick]',
  standalone: true,
})
export class DoubleClickDirective {
  @HostListener('dblclick') doubleClickHandler() {
    this.onDoubleClick.emit();
  }

  onDoubleClick = output<void>();
}
