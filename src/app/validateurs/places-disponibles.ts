import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const demandees = control.value ?? 0;
    return demandees <= restantes ? null : { placesDisponibles: true };
  };
}