import {Component, input, signal} from '@angular/core';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {FormErrorComponent} from '../../form-error/form-error';
import {StepComponent} from '../../core/models/step.model';

enum ClassVoyage {
    Economy = 'Economy',
    Business = 'Business',
    First = 'First',
}

@Component({
    selector: 'app-flight-options-step',
    imports: [ReactiveFormsModule, FormErrorComponent],
    templateUrl: './flight-options-step.html',
})
export class FlightOptionsStepComponent implements StepComponent {
    formGroup = input.required<FormGroup>();

    protected readonly classVoyageData = signal([
        {name: ClassVoyage.Economy, label: 'Économique'},
        {name: ClassVoyage.Business, label: 'Affaires'},
        {name: ClassVoyage.First, label: 'Première classe'}
    ]);
}