import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section>
      <h1 class="page-title">Nueva Serie</h1>

      <form [formGroup]="serieForm" (ngSubmit)="onSubmit()" class="serie-form">

        <div class="form-group">
          <label for="title">Título *</label>
          <input
            id="title"
            type="text"
            formControlName="title"
            placeholder="Nombre de la serie"
          />
          @if (serieForm.get('title')?.invalid && serieForm.get('title')?.touched) {
            <span class="field-error">
              @if (serieForm.get('title')?.errors?.['required']) {
                El título es obligatorio.
              } @else if (serieForm.get('title')?.errors?.['minlength']) {
                Mínimo 3 caracteres.
              }
            </span>
          }
        </div>

        <div class="form-group">
          <label for="channel">Canal *</label>
          <input
            id="channel"
            type="text"
            formControlName="channel"
            placeholder="Canal de emisión"
          />
          @if (serieForm.get('channel')?.invalid && serieForm.get('channel')?.touched) {
            <span class="field-error">El canal es obligatorio.</span>
          }
        </div>

        <div class="form-group">
          <label for="rating">Valoración * (0–10)</label>
          <input
            id="rating"
            type="number"
            formControlName="rating"
            placeholder="Ej: 8"
            min="0"
            max="10"
          />
          @if (serieForm.get('rating')?.invalid && serieForm.get('rating')?.touched) {
            <span class="field-error">
              @if (serieForm.get('rating')?.errors?.['required']) {
                La valoración es obligatoria.
              } @else {
                Debe ser un valor entre 0 y 10.
              }
            </span>
          }
        </div>

        @if (successMessage) {
          <div class="success-box">
            {{ successMessage }}
          </div>
        }

        @if (errorMessage) {
          <div class="error-box">
            {{ errorMessage }}
          </div>
        }

        <div class="form-actions">
          <button type="submit" [disabled]="serieForm.invalid || submitting" class="btn-submit">
            {{ submitting ? 'Enviando...' : 'Crear Serie' }}
          </button>
        </div>

      </form>
    </section>
  `,
  styles: [`
    .page-title {
      font-size: 1.5rem;
      margin-bottom: 20px;
      color: #1a1a2e;
    }
    .serie-form {
      max-width: 480px;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      margin-bottom: 18px;
    }
    label {
      margin-bottom: 6px;
      font-size: 0.9rem;
      font-weight: bold;
      color: #333;
    }
    input {
      padding: 9px 12px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s;
    }
    input:focus {
      border-color: #0066cc;
    }
    .field-error {
      margin-top: 4px;
      font-size: 0.82rem;
      color: #c0392b;
    }
    .success-box {
      background-color: #e8f5e9;
      border: 1px solid #a5d6a7;
      color: #2e7d32;
      border-radius: 4px;
      padding: 10px 14px;
      margin-bottom: 16px;
      font-size: 0.9rem;
    }
    .error-box {
      background-color: #fdecea;
      border: 1px solid #f5c6c6;
      color: #c0392b;
      border-radius: 4px;
      padding: 10px 14px;
      margin-bottom: 16px;
      font-size: 0.9rem;
    }
    .form-actions {
      margin-top: 8px;
    }
    .btn-submit {
      padding: 10px 24px;
      background-color: #1a1a2e;
      color: #fff;
      border: none;
      border-radius: 4px;
      font-size: 0.95rem;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .btn-submit:hover:not(:disabled) {
      background-color: #2d2d4e;
    }
    .btn-submit:disabled {
      background-color: #aaa;
      cursor: not-allowed;
    }
  `]
})
export class NewComponent {
  private fb = inject(FormBuilder);
  private seriesService = inject(SeriesService);
  private router = inject(Router);

  submitting = false;
  successMessage = '';
  errorMessage = '';

  serieForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    channel: ['', Validators.required],
    rating: [null as number | null, [Validators.required, Validators.min(0), Validators.max(10)]]
  });

  onSubmit(): void {
    if (this.serieForm.invalid) return;

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const payload = {
      title: this.serieForm.value.title as string,
      channel: this.serieForm.value.channel as string,
      rating: this.serieForm.value.rating as number
    };

    this.seriesService.create(payload).subscribe({
      next: (res) => {
        const id = res._id ?? res.id ?? JSON.stringify(res);
        this.successMessage = `Serie creada con ID: ${id}. Redirigiendo...`;
        this.submitting = false;
        setTimeout(() => this.router.navigate(['/home']), 2000);
      },
      error: (err) => {
        this.errorMessage = 'Error al crear la serie: ' + (err.message || 'Error desconocido');
        this.submitting = false;
      }
    });
  }
}
