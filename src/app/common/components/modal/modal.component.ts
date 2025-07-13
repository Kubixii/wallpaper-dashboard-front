import { Component, inject, input, output } from '@angular/core';

import { ButtonDirective } from '../../directives/button/button.directive';
import { MODAL_INSTANCE } from '../portal/portal.provider';
import { ModalI18NConfig } from './modal.schema';
import { openModal } from '../../animations/open-modal';

@Component({
  selector: 'wd-modal',
  imports: [ButtonDirective],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  animations: [openModal],
})
export class ModalComponent {
  i18n = input.required<ModalI18NConfig>();

  closeModal = output<void>();

  submitModal = output<void>();

  _closeModal() {
    this.closeModal.emit();
  }

  _submitModal() {
    this.submitModal.emit();
  }
}
