import {Component, input} from '@angular/core';
import {AbstractControl} from '@angular/forms';

@Component({
    selector: 'app-form-error',
    imports: [],
    templateUrl: './form-error.html',
})
export class FormErrorComponent {
    control = input.required<AbstractControl>();

    getErrorMessages(): string[] {
        const control = this.control();

        if (!control?.errors) return [];

        const errors = control.errors;
        const messages: string[] = [];

        if (errors['required']) {
            messages.push('Ce champ est obligatoire');
        }

        if (errors['minlength']) {
            messages.push(
                `Ce champ doit avoir au moins ${errors['minlength'].requiredLength} caractères`
            );
        }

        if (errors['maxlength']) {
            messages.push(
                `Ce champ doit avoir au maximum ${errors['maxlength'].requiredLength} caractères`
            );
        }

        if (errors['email']) {
            messages.push(`L'adresse email n'est pas valide`);
        }

        if (errors['invalidFrenchPhone']) {
            messages.push(`Le numéro de téléphone doit être français et valide`);
        }

        if (errors['min']) {
            messages.push(`La valeur est trop petite`);
        }

        if (errors['minDate']) {
            messages.push(`La date de départ ne peut pas être antérieure à aujourd'hui`);
        }

        if (errors['invalidEndDate']) {
            messages.push(`La date de retour doit être au moins un jour après la date de départ`);
        }

        if (errors['age']) {
            messages.push(`L'âge doit être un nombre valide entre 0 et 150`);
        }

        return messages;
    }
}
