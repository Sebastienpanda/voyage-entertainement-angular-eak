import {Component, effect, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {phoneValidator} from './core/validators/voyage/phone.validator';
import {afterDateValidator} from './core/validators/date/after-date.validator';
import {minDateValidator} from './core/validators/date/min-date.validator';
import {ageValidator} from './core/validators/passenger/age.validator';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormStepperService} from './core/services/form-stepper.service';
import {STEPS_CONFIG} from './core/config/steps.config';
import {StepperComponent} from './shared/stepper/stepper';
import {NgComponentOutlet} from '@angular/common';

type Identity = {
    firstName: FormControl<string | null>;
    lastName: FormControl<string | null>;
    email: FormControl<string | null>;
    phone?: FormControl<string | null>
}

type Voyage = {
    travelType: FormControl<string | null>
}

type InfoVol = {
    startCity: FormControl<string | null>
    endCity: FormControl<string | null>
    dateOfStart: FormControl<string | null>
    dateOfEnd: FormControl<string | null>
}

type PassengerAdditional = {
    hasAdditional: FormControl<boolean | null>
    firstName: FormControl<string | null>
    lastName: FormControl<string | null>
    age: FormControl<number | null>
}

enum ClassVoyage {
    Economy = 'Economy',
    Business = 'Business',
    First = 'First',
}

type OptionVol = {
    bagage: FormControl<boolean | null>
    classVoyage: FormControl<ClassVoyage | null>
}

type VoyageFormGroup = FormGroup<{
    identity: FormGroup<Identity>;
    passengerAdditional: FormGroup<PassengerAdditional>;
    voyage: FormGroup<Voyage>;
    infoVol: FormGroup<InfoVol>;
    classVoyage: FormGroup<OptionVol>;
}>

type TableVoyage = NonNullable<ReturnType<VoyageFormGroup['getRawValue']>>

@Component({
    selector: 'app-root',
    imports: [
        ReactiveFormsModule,
        StepperComponent,
        NgComponentOutlet
    ],
    templateUrl: './app.html',
})
export class App {

    protected readonly tableVoyage = signal<TableVoyage[]>([])
    protected readonly form: VoyageFormGroup = new FormGroup({
        identity: new FormGroup<Identity>({
            firstName: new FormControl<string | null>('', Validators.required),
            lastName: new FormControl<string | null>('', Validators.required),
            email: new FormControl<string | null>('', [Validators.required, Validators.email]),
            phone: new FormControl<string | null>('', {
                validators: phoneValidator
            })
        }),
        passengerAdditional: new FormGroup<PassengerAdditional>({
            hasAdditional: new FormControl<boolean | null>(false),
            firstName: new FormControl<string | null>(''),
            lastName: new FormControl<string | null>(''),
            age: new FormControl<number | null>(null)
        }),
        voyage: new FormGroup<Voyage>({
            travelType: new FormControl<string | null>('', Validators.required),
        }),
        infoVol: new FormGroup<InfoVol>({
            startCity: new FormControl<string | null>('', Validators.required),
            endCity: new FormControl<string | null>('', Validators.required),
            dateOfStart: new FormControl<string | null>('', [Validators.required, minDateValidator]),
            dateOfEnd: new FormControl<string | null>('', [Validators.required])
        }, {
            validators: afterDateValidator
        }),
        classVoyage: new FormGroup<OptionVol>({
            bagage: new FormControl<boolean | null>(false),
            classVoyage: new FormControl<ClassVoyage | null>(ClassVoyage.First, Validators.required)
        })
    });


    private readonly travelTypeControl = this.form.controls.voyage.controls.travelType;
    protected readonly travelTypeValue = toSignal(
        this.travelTypeControl.valueChanges,
        {initialValue: this.travelTypeControl.value}
    );
    private readonly hasAdditionalControl = this.form.controls.passengerAdditional.controls.hasAdditional;
    protected readonly hasAdditionalValue = toSignal(
        this.hasAdditionalControl.valueChanges,
        {initialValue: this.hasAdditionalControl.value}
    );

    constructor(protected readonly stepperService: FormStepperService) {
        this.stepperService.setSteps(STEPS_CONFIG);
        this.stepperService.setForm(this.form);

        effect(() => {
            const type = this.travelTypeValue();
            const infoVolGroup = this.form.controls.infoVol;
            const dateEndCtrl = infoVolGroup.controls.dateOfEnd;

            if (type === 'oneway') {
                dateEndCtrl.disable();
                dateEndCtrl.clearValidators();
                dateEndCtrl.updateValueAndValidity();
                // Remove the afterDateValidator from the FormGroup for oneway trips
                infoVolGroup.clearValidators();
                infoVolGroup.updateValueAndValidity();
            } else if (type === 'roundtrip') {
                dateEndCtrl.enable();
                dateEndCtrl.setValidators([Validators.required, minDateValidator]);
                dateEndCtrl.updateValueAndValidity();
                // Re-add the afterDateValidator for roundtrip
                infoVolGroup.setValidators(afterDateValidator);
                infoVolGroup.updateValueAndValidity();
            }
        });

        effect(() => {
            const hasAdditional = this.hasAdditionalValue();
            const passengerControls = this.form.controls.passengerAdditional.controls;
            const firstNameCtrl = passengerControls.firstName;
            const lastNameCtrl = passengerControls.lastName;
            const ageCtrl = passengerControls.age;

            if (hasAdditional) {
                firstNameCtrl.setValidators(Validators.required);
                lastNameCtrl.setValidators(Validators.required);
                ageCtrl.setValidators([Validators.required, ageValidator]);
            } else {
                firstNameCtrl.clearValidators();
                lastNameCtrl.clearValidators();
                ageCtrl.clearValidators();
            }

            firstNameCtrl.updateValueAndValidity();
            lastNameCtrl.updateValueAndValidity();
            ageCtrl.updateValueAndValidity();
        });
    }

    onSubmit() {
        if (this.stepperService.isFormValid()) {
            console.log('Form submitted:', this.form.value);
            this.tableVoyage.update(voyages => [...voyages, this.form.getRawValue()]);
            this.form.reset();
        }
    }

    removeVoyage(index: number) {
        this.tableVoyage.update(voyages => voyages.filter((_, i) => i !== index));
    }

    onReset() {
        this.stepperService.reset();
    }

    getCurrentStepComponent() {
        const config = this.stepperService.currentStepConfig();
        return config ? config.component : null;
    }
    
    getCurrentStepFormGroup(): FormGroup | null {
        const stepConfig = this.stepperService.currentStepConfig();
        if (!stepConfig) return null;

        const formGroup = this.form.get(stepConfig.formGroupName);
        return formGroup instanceof FormGroup ? formGroup : null;
    }
}
