import { Component, OnInit, inject } from '@angular/core';
import { SeriesService, Serie } from '../../services/series.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section>
      <h1 class="page-title">Listado de Series</h1>

      @if (loading) {
        <p class="status-msg">Cargando series...</p>
      }

      @if (error) {
        <p class="status-msg error">Error al cargar las series: {{ error }}</p>
      }

      @if (!loading && !error) {
        @if (series.length === 0) {
          <p class="status-msg">No hay series disponibles.</p>
        } @else {
          <table class="series-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Canal</th>
                <th>Valoración</th>
              </tr>
            </thead>
            <tbody>
              @for (serie of series; track serie._id) {
                <tr>
                  <td>{{ serie.title }}</td>
                  <td>{{ serie.channel }}</td>
                  <td>
                    <span class="rating">{{ serie.rating }} / 10</span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      }
    </section>
  `,
  styles: [`
    .page-title {
      font-size: 1.5rem;
      margin-bottom: 20px;
      color: #1a1a2e;
    }
    .status-msg {
      margin-top: 12px;
      color: #555;
    }
    .status-msg.error {
      color: #c0392b;
    }
    .series-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8px;
    }
    .series-table th,
    .series-table td {
      text-align: left;
      padding: 10px 14px;
      border-bottom: 1px solid #e0e0e0;
    }
    .series-table thead tr {
      background-color: #f0f4f8;
    }
    .series-table tbody tr:hover {
      background-color: #fafafa;
    }
    .rating {
      font-weight: bold;
      color: #0066cc;
    }
  `]
})
export class HomeComponent implements OnInit {
  private seriesService = inject(SeriesService);

  series: Serie[] = [];
  loading = true;
  error = '';

  ngOnInit(): void {
    this.seriesService.getAll().subscribe({
      next: (res) => {
        this.series = res.data ?? (res as unknown as Serie[]);
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Error desconocido';
        this.loading = false;
      }
    });
  }
}
