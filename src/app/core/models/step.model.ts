import {Type, InputSignal} from '@angular/core';
import {FormGroup} from '@angular/forms';

export interface StepConfig {
    id: string;
    label: string;
    shortLabel?: string;
    component: Type<any>;
    formGroupName: string;
}

export interface StepComponent {
    formGroup: InputSignal<FormGroup>;
}
