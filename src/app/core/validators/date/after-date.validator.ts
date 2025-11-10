import type {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';

export const afterDateValidator: ValidatorFn = (
    control: AbstractControl,
): ValidationErrors | null => {
    const start = control.get('dateOfStart')
    const end = control.get('dateOfEnd')

    if (!start || !end) return null;

    const startValue = start.value
    const endValue = end.value
    
    const startDate = new Date(startValue);
    const endDate = new Date(endValue);

    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    const diff = (endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24);

    return diff >= 1 ? null : {invalidEndDate: true};
};
