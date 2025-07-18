import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  InitConfigForm,
  InitializeConfigModalService,
} from './initialize-config-modal.service';

import { MODAL_INSTANCE } from '../../../common/components/portal/portal.provider';
import { ModalComponent } from '../../../common/components/modal/modal.component';
import { take } from 'rxjs';
import { NumberInputComponent } from '../../../common/components/inputs/number-input/number-input.component';
import { SliderInputComponent } from '../../../common/components/inputs/slider-input/slider-input.component';

@Component({
  selector: 'wd-initialize-config-modal',
  imports: [
    ModalComponent,
    FormsModule,
    ReactiveFormsModule,
    NumberInputComponent,
    SliderInputComponent,
  ],
  templateUrl: './initialize-config-modal.component.html',
  styleUrl: './initialize-config-modal.component.scss',
})
export class InitializeConfigModalComponent {
  private initializeConfigModalService = inject(InitializeConfigModalService);

  instance = inject(MODAL_INSTANCE);

  protected configForm = new FormGroup<InitConfigForm>({
    desktopInstances: new FormControl<number>(0, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    cellSize: new FormControl<number>(0, {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  submitConfig(): void {
    this.initializeConfigModalService
      .initializeConfig({
        cellSize: this.configForm.value.cellSize ?? 0,
        desktopInstances: this.configForm.value.desktopInstances ?? 0,
      })
      .pipe(take(1))
      .subscribe((d) => {
        this.instance.resolve();
      });
  }
}
