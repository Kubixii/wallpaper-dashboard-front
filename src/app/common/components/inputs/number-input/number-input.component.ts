import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'wd-number-input',
  imports: [ReactiveFormsModule],
  templateUrl: './number-input.component.html',
  styleUrl: './number-input.component.scss'
})
export class NumberInputComponent {
  control=input.required<FormControl<number>>()

  label=input.required<string>()

  placeholder=input<string>()

  minValue=input<number>()

  maxValue=input<number>()

  step=input<number>()
}
