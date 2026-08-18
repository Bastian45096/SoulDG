import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PasswordStatus } from '../../models/register.models';

@Component({
  selector: 'app-password-strength',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (password.length > 0) {
      <div class="strength-wrapper">
        <!-- Barra -->
        <div class="strength-container">
          <div class="strength-bar" 
               [class.weak]="status.strength === 'weak'" 
               [class.medium]="status.strength === 'medium'" 
               [class.strong]="status.strength === 'strong'">
          </div>
        </div>
        <!-- Texto -->
        <div class="strength-text" 
             [class.text-weak]="status.strength === 'weak'" 
             [class.text-medium]="status.strength === 'medium'" 
             [class.text-strong]="status.strength === 'strong'">
          Seguridad: {{ status.text }}
        </div>
        
        <!-- Lista de Requisitos -->
        <ul class="requirements-list">
          <li [class.met]="status.requirements.lengthMet">
            <span class="icon">{{ status.requirements.lengthMet ? '✓' : '○' }}</span> Mínimo 9 caracteres
          </li>
          <li [class.met]="status.requirements.hasNumber">
            <span class="icon">{{ status.requirements.hasNumber ? '✓' : '○' }}</span> Al menos 1 número
          </li>
          <li [class.met]="status.requirements.hasSpecial">
            v
          </li>
        </ul>
      </div>
    }
  `,
  styles: [`
    .strength-wrapper { margin-top: 6px; }
    .strength-container { height: 4px; background: #333; border-radius: 2px; overflow: hidden; margin-bottom: 4px; }
    .strength-bar { height: 100%; width: 0%; transition: all 0.3s ease; }
    .strength-bar.weak { width: 33%; background-color: #ff5252; }
    .strength-bar.medium { width: 66%; background-color: #ff9800; }
    .strength-bar.strong { width: 100%; background-color: #4caf50; }
    
    .strength-text { font-size: 0.7rem; text-align: right; font-weight: 600; margin-bottom: 6px; display: block; }
    .text-weak { color: #ff5252; } .text-medium { color: #ff9800; } .text-strong { color: #4caf50; }

    .requirements-list { list-style: none; padding: 0; margin: 0; font-size: 0.7rem; color: #888; }
    .requirements-list li { margin-bottom: 2px; transition: color 0.3s; display: flex; align-items: center; }
    .requirements-list li.met { color: #4caf50; }
    .icon { margin-right: 6px; font-weight: bold; }
  `]
})
export class PasswordStrengthComponent {
  @Input() set password(val: string) {
    this._password = val;
    this.calculateStatus();
  }
  get password(): string { return this._password; }
  
  private _password = '';
  status: PasswordStatus = {
    strength: '',
    text: '',
    requirements: { lengthMet: false, hasNumber: false, hasSpecial: false }
  };

  private calculateStatus() {
    const p = this._password;
    const len = p.length >= 9;
    const num = /\d/.test(p);
    const spec = /[!@#$%^&*(),.?":{}|<>]/.test(p);

    this.status.requirements = { lengthMet: len, hasNumber: num, hasSpecial: spec };
    
    const score = [len, num, spec].filter(Boolean).length;
    if (score === 0) { this.status.strength = ''; this.status.text = ''; }
    else if (score === 1) { this.status.strength = 'weak'; this.status.text = 'Débil'; }
    else if (score === 2) { this.status.strength = 'medium'; this.status.text = 'Media'; }
    else { this.status.strength = 'strong'; this.status.text = 'Fuerte'; }
  }
}