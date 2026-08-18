import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RegisterFormData } from '../../models/register.models';

@Component({
  selector: 'app-register-form-fields',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <!-- Nombre -->
    <div class="input-group">
      <label>Nombre Completo</label>
      <input 
        type="text" 
        name="fullname" 
        [(ngModel)]="data.fullname" 
        (ngModelChange)="onInputChange()"
        placeholder="Ej: Juan Pérez" 
        class="custom-input" 
      />
    </div>

    <!-- Email -->
    <div class="input-group">
      <label>Correo Electrónico</label>
      <input 
        type="email" 
        name="email" 
        [(ngModel)]="data.email" 
        (ngModelChange)="onInputChange()"
        placeholder="juan@empresa.com" 
        class="custom-input" 
      />
    </div>

    <!-- Confirmar Password -->
    <div class="input-group">
      <label>Confirmar Contraseña</label>
      <input 
        type="password" 
        name="confirmPassword" 
        [(ngModel)]="data.confirmPassword" 
        (ngModelChange)="onInputChange()"
        [class.input-error]="data.confirmPassword && data.password !== data.confirmPassword"
        placeholder="Repite tu contraseña" 
        class="custom-input" 
      />
      @if (data.confirmPassword && data.password !== data.confirmPassword) {
        <small class="error-text">Las contraseñas no coinciden</small>
      }
    </div>
  `,
  styles: [`
    .input-group { text-align: left; margin-bottom: 0.8rem; position: relative; }
    label { display: block; margin-bottom: 0.3rem; font-size: 0.75rem; color: #b0b0b0; font-weight: 500; }
    .custom-input { width: 100%; padding: 0.65rem; background: #2a2a2a; border: 1px solid #333; border-radius: 8px; color: #fff; font-size: 0.85rem; box-sizing: border-box; transition: all 0.3s; }
    .custom-input:focus { outline: none; border-color: #E95420; background: #333; box-shadow: 0 0 0 2px rgba(233, 84, 32, 0.15); }
    .input-error { border-color: #ff5252; background: rgba(255, 82, 82, 0.05); }
    .error-text { color: #ff5252; font-size: 0.7rem; margin-top: 4px; display: block; }
  `]
})
export class RegisterFormFieldsComponent {
  // CORRECCIÓN: El nombre de la propiedad debe ser 'data' para coincidir con el template
  @Input() data: RegisterFormData = { fullname: '', email: '', password: '', confirmPassword: '' };
  
  @Output() dataChange = new EventEmitter<RegisterFormData>();

  onInputChange() {
    // Emitimos el objeto completo actualizado
    this.dataChange.emit(this.data);
  }
}