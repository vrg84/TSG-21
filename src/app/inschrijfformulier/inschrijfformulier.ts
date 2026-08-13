import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-inschrijfformulier',
  imports: [ReactiveFormsModule],
  templateUrl: './inschrijfformulier.html',
  styleUrl: './inschrijfformulier.scss',
})
export class Inschrijfformulier {
  private readonly formBuilder = inject(FormBuilder);

  protected readonly form = this.formBuilder.group({
    name: ['', Validators.required],
    registration: ['', Validators.required],
    contactPreference: ['', Validators.required],
    email: [''],
    phone: [''],
    terms: [false, Validators.requiredTrue],
  });

  protected submitted = false;
  protected sent = false;

  protected selectContactPreference(preference: string): void {
    const emailControl = this.form.controls.email;
    const phoneControl = this.form.controls.phone;

    if (preference === 'email') {
      emailControl.setValidators([Validators.required, Validators.email]);
      phoneControl.clearValidators();
      phoneControl.reset('');
    } else {
      phoneControl.setValidators([Validators.required, this.phoneValidator()]);
      emailControl.clearValidators();
      emailControl.reset('');
    }

    emailControl.updateValueAndValidity();
    phoneControl.updateValueAndValidity();
  }

  protected submit(): void {
    this.submitted = true;
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    console.log('Inschrijving verzonden', this.form.getRawValue());
    this.sent = true;
  }

  protected showError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submitted);
  }

  protected errorMessage(controlName: keyof typeof this.form.controls): string {
    const control = this.form.controls[controlName];

    if (controlName === 'name') {
      return 'Naam is verplicht.';
    }

    if (controlName === 'registration' || controlName === 'contactPreference') {
      return 'Maak een keuze.';
    }

    if (controlName === 'email') {
      return 'Voer een geldig e-mailadres in.';
    }

    if (controlName === 'phone') {
      return 'Voer een geldig telefoonnummer in.';
    }

    return 'Je moet akkoord gaan met de voorwaarden.';
  }

  private phoneValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = String(control.value ?? '').trim();
      const digits = value.replace(/[\s-]/g, '').replace(/^\+/, '');

      if (!/^\+?[\d\s-]+$/.test(value) || digits.length < 10) {
        return { phone: true };
      }

      return null;
    };
  }
}
