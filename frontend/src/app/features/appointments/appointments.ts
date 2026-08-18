import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { SERVICES } from '../../core/data/site.data';
import { AppointmentRequest } from '../../core/models/site.models';
import { WhatsappService } from '../../core/services/whatsapp.service';

@Component({ selector: 'app-appointments', imports: [ReactiveFormsModule], templateUrl: './appointments.html' })
export class Appointments {
  private readonly fb = inject(FormBuilder);
  private readonly whatsapp = inject(WhatsappService);
  readonly services = SERVICES;
  readonly minDate = new Date().toISOString().split('T')[0];
  readonly maxDate = datePlusDays(90);
  readonly whatsappOpened = signal(false);
  readonly duplicateRequest = signal(false);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, fullNameValidator()]],
    phone: ['', [Validators.required, peruvianMobileValidator()]],
    service: [inject(ActivatedRoute).snapshot.queryParamMap.get('servicio') ?? '', Validators.required],
    date: ['', [Validators.required, appointmentDateValidator(90)]],
    message: ['', [Validators.maxLength(300), usefulTextValidator()]]
  });

  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.whatsappOpened.set(false);
      this.duplicateRequest.set(false);
    });
  }

  get detailsComplete(): boolean {
    return this.form.valid && !this.duplicateRequest();
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const request = this.normalizedRequest();
    if (this.wasRecentlySubmitted(request)) {
      this.duplicateRequest.set(true);
      return;
    }
    this.rememberSubmission(request);
    this.whatsappOpened.set(true);
    window.open(this.whatsapp.appointmentUrl(request), '_blank', 'noopener,noreferrer');
  }

  private normalizedRequest(): AppointmentRequest {
    const value = this.form.getRawValue();
    return {
      ...value,
      name: value.name.trim().replace(/\s+/g, ' '),
      phone: value.phone.replace(/\D/g, '').replace(/^51(?=9\d{8}$)/, ''),
      message: value.message.trim().replace(/\s+/g, ' ')
    };
  }

  private wasRecentlySubmitted(request: AppointmentRequest): boolean {
    const signature = `${request.phone}|${request.service}|${request.date}`;
    return this.recentSubmissions().some(item => item.signature === signature && Date.now() - item.createdAt < 24 * 60 * 60 * 1000);
  }

  private rememberSubmission(request: AppointmentRequest): void {
    const submissions = this.recentSubmissions().filter(item => Date.now() - item.createdAt < 24 * 60 * 60 * 1000);
    submissions.push({ signature: `${request.phone}|${request.service}|${request.date}`, createdAt: Date.now() });
    localStorage.setItem('dental-risco-recent-appointments', JSON.stringify(submissions.slice(-10)));
  }

  private recentSubmissions(): Array<{ signature: string; createdAt: number }> {
    try { return JSON.parse(localStorage.getItem('dental-risco-recent-appointments') ?? '[]'); }
    catch { return []; }
  }
}

function fullNameValidator(): ValidatorFn {
  return (control: AbstractControl<string>): ValidationErrors | null => {
    const value = control.value.trim().replace(/\s+/g, ' ');
    if (!value) return null;
    const words = value.split(' ');
    if (!/^[\p{L}]+(?:[ '-][\p{L}]+)+$/u.test(value) || words.length < 2 || words.length > 6) return { fullName: true };
    const normalized = words.map(word => word.toLocaleLowerCase('es'));
    return new Set(normalized).size !== normalized.length ? { repeatedName: true } : null;
  };
}

function peruvianMobileValidator(): ValidatorFn {
  return (control: AbstractControl<string>): ValidationErrors | null => {
    const digits = control.value.replace(/\D/g, '').replace(/^51(?=9\d{8}$)/, '');
    return digits && !/^9\d{8}$/.test(digits) ? { mobile: true } : null;
  };
}

function appointmentDateValidator(maxDays: number): ValidatorFn {
  return (control: AbstractControl<string>): ValidationErrors | null => {
    if (!control.value) return null;
    const selected = new Date(`${control.value}T12:00:00`);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const limit = new Date(today); limit.setDate(limit.getDate() + maxDays);
    return selected < today || selected > limit ? { appointmentDate: true } : null;
  };
}

function usefulTextValidator(): ValidatorFn {
  return (control: AbstractControl<string>): ValidationErrors | null => {
    const value = control.value.trim();
    if (!value) return null;
    if (/(.)\1{4,}/iu.test(value) || /\b([\p{L}]+)(?:\s+\1){2,}\b/iu.test(value)) return { repetitiveText: true };
    return null;
  };
}

function datePlusDays(days: number): string {
  const date = new Date(); date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}
