import { Component } from '@angular/core';

@Component({
  selector: 'app-register-header',
  standalone: true,
  template: `
    <div class="header-container">
      <h2 class="title">Crear Cuenta</h2>
      <p class="subtitle">Únete a SoulDG</p>
    </div>
  `,
  styles: [`
    .header-container { text-align: center; margin-bottom: 1.5rem; }
    .title { margin: 0; font-size: 1.5rem; font-weight: 700; color: #fff; }
    .subtitle { margin: 0.5rem 0 0; font-size: 0.8rem; color: #b0b0b0; text-transform: uppercase; letter-spacing: 1.2px; }
  `]
})
export class RegisterHeaderComponent {}