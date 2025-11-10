import {computed, Injectable, signal} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {StepConfig} from '../models/step.model';

@Injectable({
    providedIn: 'root'
})
export class FormStepperService {
    private readonly _currentStep = signal(0);
    readonly currentStep = this._currentStep.asReadonly();
    readonly isFirstStep = computed(() => this._currentStep() === 0);
    private readonly _steps = signal<StepConfig[]>([]);
    readonly steps = this._steps.asReadonly();
    readonly totalSteps = computed(() => this._steps().length);
    readonly isLastStep = computed(() => this._currentStep() === this.totalSteps() - 1);
    readonly currentStepConfig = computed(() => this._steps()[this._currentStep()]);
    private _form: FormGroup | null = null;

    setSteps(steps: StepConfig[]): void {
        this._steps.set(steps);
    }

    setForm(form: FormGroup): void {
        this._form = form;
    }

    nextStep(): void {
        if (!this.isLastStep() && this.canProceedFromCurrentStep()) {
            this._currentStep.update(step => step + 1);
        }
    }

    previousStep(): void {
        if (!this.isFirstStep()) {
            this._currentStep.update(step => step - 1);
        }
    }

    goToStep(stepIndex: number): void {
        for (let i = 0; i < stepIndex; i++) {
            if (!this.canProceedFromStep(i)) {
                return;
            }
        }
        this._currentStep.set(stepIndex);
    }

    canProceedFromCurrentStep(): boolean {
        return this.canProceedFromStep(this._currentStep());
    }

    canProceedFromStep(stepIndex: number): boolean {
        if (!this._form) return false;

        const step = this._steps()[stepIndex];
        if (!step) return false;

        const formGroup = this._form.get(step.formGroupName);
        return formGroup ? formGroup.valid : false;
    }

    reset(): void {
        this._currentStep.set(0);
        this._form?.reset();
    }

    isFormValid(): boolean {
        return this._form?.valid ?? false;
    }
}
