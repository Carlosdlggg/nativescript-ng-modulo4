import { Directive, Input } from '@angular/core'
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms'

/**
 * Validador personalizado como directiva de Angular.
 * Uso: <TextField [(ngModel)]="termino" minLongitud="3"></TextField>
 * Marca el control como inválido si el texto tiene menos caracteres que el mínimo.
 */
@Directive({
  standalone: false,
  selector: '[minLongitud][ngModel]',
  providers: [{ provide: NG_VALIDATORS, useExisting: MinLongitudDirective, multi: true }],
})
export class MinLongitudDirective implements Validator {
  @Input() minLongitud: string | number = 3

  validate(control: AbstractControl): ValidationErrors | null {
    const valor: string = (control.value || '').toString().trim()
    const minimo = Number(this.minLongitud)
    if (valor.length > 0 && valor.length < minimo) {
      return { minLongitud: { requerido: minimo, actual: valor.length } }
    }
    return null
  }
}
