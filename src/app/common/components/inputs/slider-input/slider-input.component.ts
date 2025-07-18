import { AsyncPipe, NgStyle } from '@angular/common';
import { Component, HostBinding, input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'wd-slider-input',
  imports: [ReactiveFormsModule, NgStyle, AsyncPipe],
  templateUrl: './slider-input.component.html',
  styleUrl: './slider-input.component.scss',
})
export class SliderInputComponent implements OnInit {
  @HostBinding('attr.style') get cssVars() {
    return `
      --label-offset:${(this.control().value ?? 1) * 100}%;
      --label-visible:${this.labelVisible ? '1' : '0'};
    `;
  }

  control = input.required<FormControl<number>>();

  label = input.required<string>();

  placeholder = input<string>();

  step = input<number>();

  minValue = input<number>(1);

  maxValue = input<number>(10);

  labelVisible = false;

  sliderWidth$: Observable<{ background: string }>;

  ngOnInit(): void {
    this.sliderWidth$ = this.control().valueChanges.pipe(
      switchMap((value) => {
        const width =
          ((this.control().value - this.minValue()) /
            (this.maxValue() - this.minValue())) *
          100;
        return of({
          background: `linear-gradient(
          90deg,
          rgba(160, 176, 207, 1) ${width}%,
          rgba(216, 223, 234, 1) ${width}%
        )`,
        });
      }),
    );
  }
}
