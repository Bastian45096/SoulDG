import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginCredentials } from '../../models/login.models';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <form class="login-form" (ngSubmit)="handleSubmit()">
      <div class="input-group">
        <label for="username">Usuario</label>
        <input 
          type="text" 
          id="username" 
          name="username" 
          [(ngModel)]="credentials.username" 
          required 
          placeholder="admin"
          class="custom-input"
          [disabled]="isLoading"
        />
      </div>

      <div class="input-group">
        <label for="password">Contraseña</label>
        <input 
          type="password" 
          id="password" 
          name="password" 
          [(ngModel)]="credentials.password" 
          required 
          placeholder="••••••"
          class="custom-input"
          [disabled]="isLoading"
        />
      </div>

      <button type="submit" [disabled]="!credentials.username || !credentials.password || isLoading">
        {{ isLoading ? 'Procesando...' : 'Acceder al Sistema' }}
      </button>

      <div *ngIf="error" class="error-msg">
        {{ error }}
      </div>
    </form>
  `,
  styles: [`
    .login-form { display: flex; flex-direction: column; gap: 1.2rem; text-align: left; }
    
    label {
      display: block; margin-bottom: 0.5rem; font-size: 0.85rem;
      color: #b0b0b0; font-weight: 500;
    }

    .custom-input {
      width: 100%; padding: 0.8rem; background: #2a2a2a;
      border: 1px solid #333; border-radius: 10px; color: #fff;
      font-size: 0.95rem; box-sizing: border-box; transition: all 0.3s ease;
    }
    .custom-input:focus {
      outline: none; border-color: #E95420; background: #333;
      box-shadow: 0 0 0 3px rgba(233, 84, 32, 0.2);
    }
    .custom-input:disabled { opacity: 0.6; cursor: not-allowed; }

    button {
      width: 100%; padding: 0.85rem; border: none; border-radius: 10px;
      background: linear-gradient(135deg, #E95420, #DD0031); color: white;
      font-weight: 600; font-size: 1rem; cursor: pointer;
      transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(221, 0, 49, 0.3);
    }
    button:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.1); }
    button:disabled { background: #444; cursor: not-allowed; box-shadow: none; }

    .error-msg {
      color: #ff5252; font-size: 0.85rem; background: rgba(255, 82, 82, 0.1);
      padding: 0.6rem; border-radius: 8px; border: 1px solid rgba(255, 82, 82, 0.2);
      animation: fadeIn 0.3s ease; text-align: center;
    }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class LoginFormComponent {
  @Input() error: string | null = null;
  @Input() isLoading: boolean = false;
  
  @Output() submitForm = new EventEmitter<LoginCredentials>();

  credentials: LoginCredentials = { username: '', password: '' };

  handleSubmit() {
    // Validación básica antes de emitir
    if (this.credentials.username && this.credentials.password) {
      this.submitForm.emit({ ...this.credentials });
    }
  }
}