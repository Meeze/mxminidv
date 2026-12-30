import { Component, inject, input, signal, effect, DestroyRef } from '@angular/core';
import { IconComponent } from '../../standalone/icon/icon.component';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { DOCUMENT } from '@angular/common';
import type { Medium, Delivery, Language, Inquiry, InquiryLabels } from '../../content';
import { InquiryService } from '../../../services/inquiry.service';

@Component({
  selector: 'app-inquiry',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent],
  templateUrl: './inquiry.component.html',
  styleUrl: './inquiry.component.scss',
})
export class InquiryComponent {
  readonly prefix = input.required<string>();
  readonly copy = input.required<InquiryLabels>();
  readonly language = input.required<Language>();
  readonly media = input.required<readonly Medium[]>();
  readonly options = input.required<readonly Delivery[]>();
  readonly preset = input<Medium>('minidv');
  readonly service = inject(InquiryService);
  private readonly document = inject(DOCUMENT);
  private readonly destroy = inject(DestroyRef);
  readonly pending = signal(false);
  readonly result = signal<'done' | 'error' | 'saved' | null>(null);
  readonly form = inject(FormBuilder).nonNullable.group({
    medium: ['minidv' as Medium, Validators.required],
    quantity: [
      1,
      [Validators.required, Validators.min(1), Validators.max(999), Validators.pattern(/^[0-9]+$/)],
    ],
    delivery: ['undecided' as Delivery, Validators.required],
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    message: ['', Validators.maxLength(2000)],
  });
  readonly fields = this.form.controls;

  constructor() {
    effect(() => {
      const medium = this.preset();
      this.fields.medium.setValue(this.media().includes(medium) ? medium : this.media()[0]);
      if (!this.options().includes(this.fields.delivery.value))
        this.fields.delivery.setValue(this.options()[0]);
    });
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.result.set(null));
  }
  submit() {
    if (this.pending() || this.result() === 'done') return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const data = this.form.getRawValue();
    const request: Inquiry = {
      ...data,
      name: data.name.trim(),
      message: data.message.trim(),
      language: this.language(),
    };
    if (!this.service.enabled) {
      this.saveDraft(request);
      return;
    }
    this.pending.set(true);
    this.result.set(null);
    this.form.disable({ emitEvent: false });
    this.service
      .send(request)
      .pipe(
        takeUntilDestroyed(this.destroy),
        finalize(() => {
          this.pending.set(false);
          this.form.enable({ emitEvent: false });
        }),
      )
      .subscribe({
        next: () => {
          this.form.reset({
            medium: this.media().includes(this.preset()) ? this.preset() : this.media()[0],
            delivery: this.options().includes('undecided') ? 'undecided' : this.options()[0],
          });
          this.result.set('done');
        },
        error: () => this.result.set('error'),
      });
  }
  private saveDraft(data: Inquiry) {
    const { form, services } = this.copy();
    const text = [
      form.title,
      '',
      form.name + ' – ' + data.name,
      form.email + ' – ' + data.email,
      form.format + ' – ' + services.medium[data.medium],
      form.amount + ' – ' + data.quantity,
      form.output + ' – ' + services.delivery[data.delivery],
      '',
      data.message,
    ].join('\n');
    const link = this.document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(text);
    link.download = 'inquiry.txt';
    link.click();
    this.result.set('saved');
  }
}
