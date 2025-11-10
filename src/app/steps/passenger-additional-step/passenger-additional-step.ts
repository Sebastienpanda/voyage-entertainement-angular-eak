import {Component, input} from '@angular/core';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {FormErrorComponent} from '../../form-error/form-error';
import {StepComponent} from '../../core/models/step.model';

@Component({
    selector: 'app-passenger-additional-step',
    imports: [ReactiveFormsModule, FormErrorComponent],
    templateUrl: './passenger-additional-step.html',
})
export class PassengerAdditionalStepComponent implements StepComponent {
    formGroup = input.required<FormGroup>();
}