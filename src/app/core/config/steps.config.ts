import {StepConfig} from '../models/step.model';
import {IdentityStepComponent} from '../../steps/identity-step/identity-step';
import {PassengerAdditionalStepComponent} from '../../steps/passenger-additional-step/passenger-additional-step';
import {VoyageStepComponent} from '../../steps/voyage-step/voyage-step';
import {FlightInfoStepComponent} from '../../steps/flight-info-step/flight-info-step';
import {FlightOptionsStepComponent} from '../../steps/flight-options-step/flight-options-step';

export const STEPS_CONFIG: StepConfig[] = [
    {
        id: 'identity',
        label: 'Identité',
        shortLabel: 'ID',
        component: IdentityStepComponent,
        formGroupName: 'identity'
    },
    {
        id: 'passengerAdditional',
        label: 'Passager supplémentaire',
        shortLabel: 'Passager',
        component: PassengerAdditionalStepComponent,
        formGroupName: 'passengerAdditional'
    },
    {
        id: 'voyage',
        label: 'Type de voyage',
        shortLabel: 'Type',
        component: VoyageStepComponent,
        formGroupName: 'voyage'
    },
    {
        id: 'infoVol',
        label: 'Informations de vol',
        shortLabel: 'Vol',
        component: FlightInfoStepComponent,
        formGroupName: 'infoVol'
    },
    {
        id: 'classVoyage',
        label: 'Options de vol',
        shortLabel: 'Options',
        component: FlightOptionsStepComponent,
        formGroupName: 'classVoyage'
    }
];