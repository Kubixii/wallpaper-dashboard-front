import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'getImageUrl',
})
export class GetImageUrlPipe implements PipeTransform {
  transform(file: File | null): unknown {
    if (file) return URL.createObjectURL(file);
    return '';
  }
}
