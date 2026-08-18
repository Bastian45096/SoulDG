import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginLogoComponent } from '../../componentes/login.logo/login-logo.component';
import { LoginFormComponent } from '../../componentes/login-form/login-form.component';
import { LoginCredentials } from '../../models/login.models';


@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [LoginLogoComponent, LoginFormComponent],
  template: `
    <div class="login-wrapper">
      <div class="login-card">
        <!-- Detalle superior decorativo -->
        <div class="card-accent"></div>
        
        <h2 class="title">SoulDG</h2>
        <p class="subtitle">Plataforma de Automatización</p>

        <!-- Componente Hijo: Logo -->
        <app-login-logo></app-login-logo>

        <!-- Componente Hijo: Formulario -->
        <app-login-form 
          [error]="errorMessage"
          [isLoading]="isLoading"
          (submitForm)="handleLogin($event)">
        </app-login-form>
      </div>
    </div>
  `,
  styles: [`
    :host {
      --bg-dark: #121212;
      --card-bg: #1e1e1e;
      display: flex; justify-content: center; align-items: center;
      min-height: 100vh; width: 100%;
      background: radial-gradient(circle at 50% 30%, #2a1510 0%, var(--bg-dark) 80%);
      font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #ffffff;
    }

    .login-card {
      background: var(--card-bg);
      width: 100%; max-width: 340px;
      padding: 2.5rem 2rem;
      border-radius: 20px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
      text-align: center;
      position: relative;
      border: 1px solid #333;
      overflow: hidden;
      z-index: 1;
    }

    .card-accent {
      position: absolute; top: 0; left: 0; right: 0; height: 4px;
      background: linear-gradient(90deg, #E95420, #DD0031);
    }

    .title { margin: 0; font-size: 1.6rem; font-weight: 700; letter-spacing: 0.5px; }
    .subtitle { margin: 0.5rem 0 2rem; font-size: 0.8rem; color: #b0b0b0; text-transform: uppercase; letter-spacing: 1.2px; }
  `]
})
export class LoginPageComponent {
  errorMessage: string | null = null;
  isLoading: boolean = false;

  constructor(private router: Router) {}

  handleLogin(credentials: LoginCredentials) {
    this.isLoading = true;
    this.errorMessage = null;

    // SIMULACIÓN DE LÓGICA DE NEGOCIO (hasta que tengamos backend)
    setTimeout(() => {
      this.isLoading = false;
      if (credentials.username === 'admin' && credentials.password === '1234') {
        // Éxito: Navegar
        this.router.navigate(['/dashboard']);
      } else {
        // Error: Actualizar estado local que se propaga al hijo
        this.errorMessage = 'Credenciales incorrectas. Prueba: admin / 1234';
      }
    }, 1500);
  }
}