import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <span>DWEC / Curso 2025/2026 / Joel Encinas</span>
    </footer>
  `,
  styles: [`
    .footer {
      background-color: #f5f5f5;
      border-top: 1px solid #ddd;
      text-align: center;
      padding: 14px 32px;
      font-size: 0.85rem;
      color: #666;
    }
  `]
})
export class FooterComponent {}
