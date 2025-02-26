import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss']
})
export class ContactFormComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const formData = this.contactForm.value;

// Replace 'https://your-backend-endpoint.com/send-email' with your actual backend URL
    this.http.post('https://your-backend-endpoint.com/send-email', formData).subscribe({
      next: (response: any) => {
        this.isSubmitting = false;
        this.successMessage = 'Your message has been sent successfully!';
        this.contactForm.reset();
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = 'There was a problem sending your message. Please try again.';
      }
    });
  }
}
