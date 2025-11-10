import {Component, inject} from '@angular/core';
import {FormStepperService} from '../../core/services/form-stepper.service';

@Component({
    selector: 'app-stepper',
    imports: [],
    templateUrl: './stepper.html',
})
export class StepperComponent {
    protected readonly stepperService = inject(FormStepperService)

    goToStep(index: number) {
        this.stepperService.goToStep(index);
    }
}
