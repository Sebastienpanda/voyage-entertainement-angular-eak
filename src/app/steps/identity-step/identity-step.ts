import {Component, input} from '@angular/core';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {FormErrorComponent} from '../../form-error/form-error';
import {StepComponent} from '../../core/models/step.model';

@Component({
    selector: 'app-identity-step',
    imports: [ReactiveFormsModule, FormErrorComponent],
    templateUrl: './identity-step.html',
})
export class IdentityStepComponent implements StepComponent {
    formGroup = input.required<FormGroup>();
}