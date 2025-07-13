import { Directive, HostBinding } from '@angular/core';

@Directive({
  selector: '[wdButton]',
})
export class ButtonDirective {
  @HostBinding('class.wd-button') wdButton = true;
}
