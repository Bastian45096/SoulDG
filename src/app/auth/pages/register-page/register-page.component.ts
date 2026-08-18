import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RegisterHeaderComponent } from '../../componentes/register-header/register-header.component';
import { PasswordStrengthComponent } from '../../componentes/password-strength/password-strength.component';
import { RegisterFormFieldsComponent } from '../../componentes/register-form-fields/register-form-fields.component';
import { RegisterFormData } from '../../models/register.models';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [
    FormsModule, 
    RegisterHeaderComponent, 
    PasswordStrengthComponent, 
    RegisterFormFieldsComponent
  ],
  template: `
    <div class="register-wrapper">
      <div class="register-card">
        
        <app-register-header></app-register-header>

        <form class="register-form" (ngSubmit)="onSubmit()">
          
          <!-- Campo Password (Necesita estar aquí para pasar el dato al componente de fuerza) -->
          <div class="input-group">
            <label>Contraseña</label>
            <input type="password" name="password" [(ngModel)]="formData.password" 
                   placeholder="Mínimo 9 caracteres" class="custom-input" />
            
            <!-- Componente de Lógica Visual de Password -->
            <app-password-strength [password]="formData.password"></app-password-strength>
          </div>

          <!-- Resto de campos -->
          <app-register-form-fields 
            [data]="formData" 
            (dataChange)="formData = $event">
          </app-register-form-fields>

          <button type="submit" [disabled]="!isFormValid()">
            Registrarse
          </button>

          @if (errorMessage) {
            <p class="error-msg">{{ errorMessage }}</p>
          }

          <div class="login-link">
            ¿Ya tienes cuenta? <a href="#" (click)="goToLogin()">Iniciar Sesión</a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    :host {
      --bg-dark: #121212; --card-bg: #1e1e1e; --text-main: #ffffff; --text-sec: #b0b0b0;
      --accent: #DD0031; --accent-orange: #E95420; --input-bg: #2a2a2a; --border-color: #333;
      --error-red: #ff5252;
      display: flex; justify-content: center; align-items: center; min-height: 100vh;
      background: radial-gradient(circle at 50% 10%, #2c1a1a 0%, var(--bg-dark) 85%);
      font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: var(--text-main); padding: 1rem;
    }
    .register-wrapper { width: 100%; display: flex; justify-content: center; }
    .register-card {
      background: var(--card-bg); width: 100%; max-width: 320px; padding: 2rem 1.5rem;
      border-radius: 16px; box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5); text-align: center;
      position: relative; border: 1px solid #333; overflow: hidden;
    }
    .register-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(90deg, var(--accent), var(--accent-orange));
    }
    .input-group { text-align: left; margin-bottom: 0.8rem; position: relative; }
    label { display: block; margin-bottom: 0.3rem; font-size: 0.75rem; color: var(--text-sec); font-weight: 500; }
    .custom-input { width: 100%; padding: 0.65rem; background: var(--input-bg); border: 1px solid var(--border-color); border-radius: 8px; color: #fff; font-size: 0.85rem; box-sizing: border-box; transition: all 0.3s; }
    .custom-input:focus { outline: none; border-color: var(--accent-orange); background: #333; box-shadow: 0 0 0 2px rgba(233, 84, 32, 0.15); }
    
    button {
      width: 100%; padding: 0.75rem; margin-top: 1rem; border: none; border-radius: 8px;
      background: linear-gradient(135deg, var(--accent), var(--accent-orange)); color: white;
      font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.3s;
      box-shadow: 0 4px 12px rgba(221, 0, 49, 0.25);
    }
    button:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(233, 84, 32, 0.35); filter: brightness(1.1); }
    button:disabled { background: #444; color: #888; cursor: not-allowed; box-shadow: none; opacity: 0.7; }
    
    .error-msg { margin-top: 1rem; color: var(--error-red); font-size: 0.8rem; background: rgba(255, 82, 82, 0.1); padding: 0.5rem; border-radius: 6px; border: 1px solid rgba(255, 82, 82, 0.2); }
    .login-link { margin-top: 1.2rem; font-size: 0.8rem; color: var(--text-sec); }
    .login-link a { color: var(--accent-orange); text-decoration: none; font-weight: 600; }
    .login-link a:hover { color: #fff; text-decoration: underline; }
  `]
})
export class RegisterPageComponent {
  formData: RegisterFormData = { fullname: '', email: '', password: '', confirmPassword: '' };
  errorMessage = '';

  constructor(private router: Router) {}

  // Validación simple de orquestación
  isFormValid(): boolean {
    const f = this.formData;
    const match = f.password === f.confirmPassword;
    const strong = f.password.length >= 9 && /\d/.test(f.password) && /[!@#$%^&*(),.?":{}|<>]/.test(f.password);
    return !!f.fullname && !!f.email && !!f.password && match && strong;
  }

  onSubmit() {
    // Simulación hasta que el backend esté listo
    console.log('Datos listos para enviar:', this.formData);
    alert('Formulario válido. Esperando backend...');
    // this.router.navigate(['/login']);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}