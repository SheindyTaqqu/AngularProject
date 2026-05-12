import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'colorDep'
})
export class ColorDepPipe implements PipeTransform {

  transform(value: string | undefined): string {
    if (!value) return 'black';
    console.log('Department received:', value);
    switch (value.toLowerCase()) {

      case 'boys clothing': return 'blue';
      case 'girls clothing': return 'pink';
      case 'babies': return 'red';
      default: return 'black';
    }


  }

}
