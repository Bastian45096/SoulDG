import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <header class="header">
      <div class="header-left">
        <h1 class="page-title">Panel de Control</h1>
        <p class="page-subtitle">Resumen de actividad y rendimiento</p>
      </div>
      <div class="header-right">
        <div class="search-box">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="text" placeholder="Buscar procesos..." [(ngModel)]="searchQuery">
        </div>
        <button class="icon-btn notification-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
          <span class="notif-dot"></span>
        </button>
        <span class="date-chip">{{ currentDate | date:'EEEE d, MMMM yyyy' }}</span>
      </div>
    </header>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
    .header { display: flex; align-items: center; justify-content: space-between; padding: 20px 32px; border-bottom: 1px solid #1f1f28; position: sticky; top: 0; background: rgba(7,7,9,0.85); backdrop-filter: blur(12px); z-index: 10; gap: 16px; flex-wrap: wrap; }
    .page-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.25rem; letter-spacing: -0.02em; line-height: 1.2; color: #eeeae3; }
    .page-subtitle { font-size: 0.72rem; color: #4a4742; margin-top: 3px; font-family: 'DM Mono', monospace; }
    .header-right { display: flex; align-items: center; gap: 10px; }
    .search-box { display: flex; align-items: center; gap: 8px; padding: 8px 14px; background: #16161c; border: 1px solid #1f1f28; border-radius: 3px; transition: border-color 0.2s; }
    .search-box:focus-within { border-color: #e8442d; }
    .search-box svg { color: #4a4742; flex-shrink: 0; }
    .search-box input { background: transparent; border: none; outline: none; color: #eeeae3; font-family: 'DM Mono', monospace; font-size: 0.78rem; width: 180px; }
    .search-box input::placeholder { color: #4a4742; }
    .icon-btn { width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; background: transparent; border: none; color: #4a4742; cursor: pointer; border-radius: 3px; transition: all 0.2s; flex-shrink: 0; }
    .icon-btn:hover { background: #1c1c24; color: #e8442d; }
    .notification-btn { position: relative; }
    .notif-dot { position: absolute; top: 6px; right: 6px; width: 7px; height: 7px; background: #e8442d; border-radius: 50%; border: 1.5px solid #0e0e12; }
    .date-chip { font-size: 0.7rem; color: #4a4742; padding: 7px 14px; background: #16161c; border: 1px solid #1f1f28; border-radius: 3px; white-space: nowrap; text-transform: capitalize; font-family: 'DM Mono', monospace; }
    @media (max-width: 768px) { .header { padding: 16px 20px; } .search-box input { width: 120px; } .date-chip { display: none; } }
  `]
})
export class TopbarComponent {
  @Input() currentDate: Date = new Date();
  searchQuery = '';
}