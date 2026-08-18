import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavItem } from '../../models/nav-item.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="sidebar" [class.collapsed]="collapsed">

      <nav class="nav-list">
        <div class="nav-section-label" *ngIf="!collapsed">Principal</div>
        <a *ngFor="let item of navItems" href="#"
           class="nav-link" [class.active]="item.active"
           [attr.title]="collapsed ? item.label : null">
          <span class="nav-icon" [innerHTML]="item.icon"></span>
          <span class="nav-text" *ngIf="!collapsed">{{ item.label }}</span>
          <span class="nav-badge" *ngIf="item.badge && !collapsed">{{ item.badge }}</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <div class="user-card" *ngIf="!collapsed">
          <div class="user-avatar">AD</div>
          <div class="user-meta">
            <span class="user-name">Admin User</span>
            <span class="user-role">Administrador</span>
          </div>
          <button class="icon-btn" (click)="onLogout()" title="Cerrar sesion">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
        <button class="collapse-btn" (click)="toggle.emit()" [title]="collapsed ? 'Expandir' : 'Colapsar'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
               [style.transform]="collapsed ? 'rotate(180deg)' : 'none'">
            <polyline points="11 17 6 12 11 7"/>
            <polyline points="18 17 13 12 18 7"/>
          </svg>
        </button>
      </div>
    </aside>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
    :host { display: contents; }
    .sidebar { width: 260px; min-height: 100vh; background: #0e0e12; border-right: 1px solid #1f1f28; display: flex; flex-direction: column; transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1); position: relative; z-index: 20; flex-shrink: 0; }
    .sidebar.collapsed { width: 68px; }
    .sidebar-header { height: 64px; display: flex; align-items: center; padding: 0 20px; gap: 12px; border-bottom: 1px solid #1f1f28; overflow: hidden; white-space: nowrap; }
    .logo-label { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.1rem; letter-spacing: -0.02em; color: #eeeae3; }
    .logo-label-mini { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 0.85rem; letter-spacing: -0.02em; color: #eeeae3; }
    .nav-list { flex: 1; padding: 20px 12px; display: flex; flex-direction: column; gap: 2px; overflow: hidden; }
    .nav-section-label { font-size: 0.6rem; color: #4a4742; letter-spacing: 0.15em; text-transform: uppercase; padding: 0 12px; margin-bottom: 8px; margin-top: 12px; white-space: nowrap; }
    .nav-section-label:first-child { margin-top: 0; }
    .nav-link { display: flex; align-items: center; padding: 10px 12px; gap: 12px; color: #8a8680; text-decoration: none; border-radius: 3px; font-size: 0.82rem; font-weight: 400; transition: all 0.2s ease; position: relative; white-space: nowrap; overflow: hidden; font-family: 'DM Mono', monospace; }
    .nav-link:hover { background: #1c1c24; color: #eeeae3; }
    .nav-link.active { background: #e8442d18; color: #eeeae3; }
    .nav-link.active::before { content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px; background: #e8442d; border-radius: 0 1px 1px 0; }
    .nav-icon { width: 20px; height: 20px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; opacity: 0.7; }
    .nav-link.active .nav-icon { opacity: 1; }
    .nav-badge { margin-left: auto; background: #e8442d; color: #fff; font-size: 0.62rem; font-weight: 600; padding: 2px 7px; border-radius: 2px; line-height: 1.3; }
    .sidebar-footer { padding: 12px; border-top: 1px solid #1f1f28; }
    .user-card { display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: 3px; transition: background 0.2s; overflow: hidden; }
    .user-card:hover { background: #1c1c24; }
    .user-avatar { width: 34px; height: 34px; border-radius: 3px; background: linear-gradient(135deg, #e8442d, #ff6b4a); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.72rem; flex-shrink: 0; color: #fff; }
    .user-meta { display: flex; flex-direction: column; min-width: 0; overflow: hidden; }
    .user-name { font-size: 0.78rem; font-weight: 500; color: #eeeae3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .user-role { font-size: 0.65rem; color: #4a4742; }
    .icon-btn { width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; background: transparent; border: none; color: #4a4742; cursor: pointer; border-radius: 3px; transition: all 0.2s; flex-shrink: 0; }
    .icon-btn:hover { background: #1c1c24; color: #e8442d; }
    .collapse-btn { width: 100%; display: flex; align-items: center; justify-content: center; padding: 8px; margin-top: 8px; background: transparent; border: 1px solid #1f1f28; color: #4a4742; cursor: pointer; border-radius: 3px; transition: all 0.2s; }
    .collapse-btn:hover { border-color: #e8442d; color: #e8442d; }
    .collapse-btn svg { transition: transform 0.3s ease; }
    @media (max-width: 768px) {
      .sidebar { position: fixed; left: 0; top: 0; height: 100%; transform: translateX(-100%); transition: transform 0.3s ease; z-index: 100; }
      .sidebar:not(.collapsed) { transform: translateX(0); box-shadow: 4px 0 24px rgba(0,0,0,0.5); }
      .sidebar.collapsed { width: 0; border: none; overflow: hidden; }
    }
  `]
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Input() navItems: NavItem[] = [];
  @Output() toggle = new EventEmitter<void>();

  constructor(private router: Router) {}

  onLogout(): void {
    if (confirm('Cerrar sesion?')) {
      this.router.navigate(['/login']);
    }
  }
}