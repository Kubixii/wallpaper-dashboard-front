import { Component, input } from '@angular/core';
import { InputCommonComponent } from '../input-common.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'wd-text-input',
  imports: [ReactiveFormsModule],
  templateUrl: './text-input.component.html',
  styleUrl: './text-input.component.scss',
})
export class TextInputComponent extends InputCommonComponent {
  control = input.required<FormControl<string>>();

  label = input.required<string>();

  placeholder = input<string>('');
}
