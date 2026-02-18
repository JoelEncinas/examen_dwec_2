import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="header-inner">
        <span class="header-title">API Series</span>
        <nav class="nav">
          <a routerLink="/home" routerLinkActive="active">Listado</a>
          <a routerLink="/new" routerLinkActive="active">Nueva Serie</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background-color: #1a1a2e;
      color: #fff;
      padding: 0 32px;
    }
    .header-inner {
      max-width: 960px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 56px;
    }
    .header-title {
      font-size: 1.2rem;
      font-weight: bold;
      letter-spacing: 0.5px;
    }
    .nav {
      display: flex;
      gap: 24px;
    }
    .nav a {
      color: #ccc;
      text-decoration: none;
      font-size: 0.95rem;
      padding: 4px 0;
      border-bottom: 2px solid transparent;
      transition: color 0.2s, border-color 0.2s;
    }
    .nav a:hover {
      color: #fff;
    }
    .nav a.active {
      color: #fff;
      border-bottom-color: #4fc3f7;
    }
  `]
})
export class HeaderComponent {}
