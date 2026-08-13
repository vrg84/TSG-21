import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected submitted = false;
  protected submittedAttempt = false;

  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    registration: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    contactPreference: new FormControl('email', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl('', { nonNullable: true }),
    terms: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] })
  });

  constructor() {
    this.form.controls.contactPreference.valueChanges.subscribe((preference) => {
      const email = this.form.controls.email;
      const phone = this.form.controls.phone;

      if (preference === 'email') {
        email.setValidators([Validators.required, Validators.email]);
        phone.clearValidators();
      } else {
        email.clearValidators();
        phone.setValidators([Validators.required, this.phoneValidator()]);
      }

      email.updateValueAndValidity();
      phone.updateValueAndValidity();
    });
  }

  protected submit(): void {
    this.submittedAttempt = true;
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    console.log(this.form.getRawValue());
    this.submitted = true;
  }

  protected showError(control: AbstractControl | null): boolean {
    return Boolean(control && control.invalid && (control.touched || this.submittedAttempt));
  }

  private phoneValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = String(control.value ?? '');
      const digits = value.replace(/\D/g, '');

      return /^[+\d\s-]+$/.test(value) && digits.length >= 10 ? null : { invalidPhone: true };
    };
  }
}
