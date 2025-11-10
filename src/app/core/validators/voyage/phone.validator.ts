import type {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';

export const phoneValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {

  const rawValue = control.value;
  if (!rawValue) {
    return null
  }

  const phone = rawValue.replaceAll(/[\s\-.]/g, '')
  const regex = /^(?:0|\+33)[1-9]\d{8}$/;

  return regex.test(phone) ? null : {invalidFrenchPhone: true};
}
