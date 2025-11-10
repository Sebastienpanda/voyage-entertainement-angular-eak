import {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';

export const ageValidator: ValidatorFn = (
    control: AbstractControl,
): ValidationErrors | null => {
    const value = control.value;

    if (!value) {
        return null;
    }

    const age = Number(value);

    if (Number.isNaN(age)) {
        return {age: true};
    }

    if (age < 0 || age > 150) {
        return {age: true};
    }

    return null;
}
