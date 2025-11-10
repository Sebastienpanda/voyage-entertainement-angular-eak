import {Component, input, signal} from '@angular/core';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {FormErrorComponent} from '../../form-error/form-error';
import {StepComponent} from '../../core/models/step.model';

type City = {
    name: string
}

@Component({
    selector: 'app-flight-info-step',
    imports: [ReactiveFormsModule, FormErrorComponent],
    templateUrl: './flight-info-step.html',
})
export class FlightInfoStepComponent implements StepComponent {
    formGroup = input.required<FormGroup>();

    protected readonly cityData = signal<City[]>([
        {name: "Paris"},
        {name: "Lyon"},
        {name: "Marseille"},
        {name: "Toulouse"},
        {name: "Bordeaux"},
        {name: "Nantes"},
        {name: "Lille"},
        {name: "Strasbourg"},
        {name: "Nice"},
        {name: "Montpellier"}
    ]);
}