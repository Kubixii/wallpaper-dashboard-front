import { Component, computed, inject, signal } from '@angular/core';
import { ModalComponent } from '../../../common/components/modal/modal.component';
import { MODAL_INSTANCE } from '../../../common/components/portal/portal.provider';
import { UploadFileComponent } from '../../../common/components/upload-file/upload-file.component';
import { FormArray, FormControl, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { TextInputComponent } from '../../../common/components/inputs/text-input/text-input.component';
import { GetImageUrlPipe } from '../../../common/pipes/get-image-url.pipe';
import { AddIconModalService } from './add-icon-modal.service';
import { take } from 'rxjs';

interface FormRow {
  icon: FormControl<File | null>;
  name: FormControl<string>;
}

type FormRowControl = FormControl<FormRow>;

@Component({
  selector: 'wd-add-icon-modal',
  imports: [
    ModalComponent,
    UploadFileComponent,
    JsonPipe,
    TextInputComponent,
    GetImageUrlPipe,
  ],
  templateUrl: './add-icon-modal.component.html',
  styleUrl: './add-icon-modal.component.scss',
})
export class AddIconModalComponent {
  private addIconModalService = inject(AddIconModalService);

  instance = inject(MODAL_INSTANCE);

  parsedFiles = signal<any[]>([]);

  form = computed(() => {
    return new FormArray<FormRowControl>(
      this.parsedFiles().map(
        (file) =>
          new FormControl<any>({
            icon: new FormControl<File>(file, {
              validators: Validators.required,
            }),
            name: new FormControl<string>('', {
              validators: Validators.required,
            }),
          }),
      ),
    );
  });

  handleFiles(event: FileList): void {
    const filesArr = Array.from(event);

    filesArr.forEach((image, index) => {
      const reader = new FileReader();

      reader.onload = (event: ProgressEvent<FileReader>) => {
        const img = new Image();

        img.onload = () => {
          const width = img.width;
          const height = img.height;

          if (width < 64 && height < 64) {
            this.parsedFiles.set([...this.parsedFiles(), image]);
          }
        };

        img.src = event.target?.result as string;
      };

      reader.readAsDataURL(image);
    });
  }

  submit(): void {
    if (this.form().valid) {
      const value = this.form().value.map((item) => ({
        ...Object.assign(
          {},
          ...Object.keys(item).map((key: string) => ({
            [key]: item[key as keyof FormRow].value,
          })),
        ),
      }));

      const formData = new FormData();

      value.forEach((row, index) => {
        formData.append(`images`, row.icon);
        formData.append(`data`, JSON.stringify({ name: row.name }));
      });

      this.addIconModalService
        .uploadIcons(formData)
        .pipe(take(1))
        .subscribe(() => {
          this.instance.resolve();
        });
    }
  }
}
