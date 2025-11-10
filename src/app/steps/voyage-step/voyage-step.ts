import {Component, input} from '@angular/core';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {FormErrorComponent} from '../../form-error/form-error';
import {StepComponent} from '../../core/models/step.model';

@Component({
    selector: 'app-voyage-step',
    imports: [ReactiveFormsModule, FormErrorComponent],
    templateUrl: './voyage-step.html',
})
export class VoyageStepComponent implements StepComponent {
    formGroup = input.required<FormGroup>();
}