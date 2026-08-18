import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface StatCard {
  title: string;
  value: string | number;
  subtitle: string;
  icon: string;
  color: string;
  trend?: string;
  trendUp?: boolean;
}

interface ExecutionLog {
  id: number;
  processName: string;
  status: 'Completed' | 'Running' | 'Failed' | 'Pending';
  duration: string;
  timestamp: string;
  user: string;
}

interface NavItem {
  label: string;
  icon: string;
  active?: boolean;
  badge?: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="layout">

      <!-- Sidebar -->
      <aside class="sidebar" [class.collapsed]="sidebarCollapsed">
        

        <nav class="nav-list">
          <div class="nav-section-label" *ngIf="!sidebarCollapsed">Principal</div>
          <a *ngFor="let item of navItems" href="#"
             class="nav-link" [class.active]="item.active"
             [attr.title]="sidebarCollapsed ? item.label : null">
            <span class="nav-icon" [innerHTML]="item.icon"></span>
            <span class="nav-text" *ngIf="!sidebarCollapsed">{{ item.label }}</span>
            <span class="nav-badge" *ngIf="item.badge && !sidebarCollapsed">{{ item.badge }}</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <div class="user-card" *ngIf="!sidebarCollapsed">
            <div class="user-avatar">AD</div>
            <div class="user-meta">
              <span class="user-name">Admin User</span>
              <span class="user-role">Administrador</span>
            </div>
            <button class="icon-btn" (click)="logout()" title="Cerrar sesion">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </button>
          </div>
          <button class="collapse-btn" (click)="toggleSidebar()" [title]="sidebarCollapsed ? 'Expandir' : 'Colapsar'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                 [style.transform]="sidebarCollapsed ? 'rotate(180deg)' : 'none'">
              <polyline points="11 17 6 12 11 7"/>
              <polyline points="18 17 13 12 18 7"/>
            </svg>
          </button>
        </div>
      </aside>

      <!-- Main -->
      <main class="main">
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

        <!-- Stats -->
        <section class="stats-row">
          <div class="stat-card" *ngFor="let stat of stats; let i = index"
               [style.animation-delay]="(i * 0.08) + 's'">
            <div class="stat-top">
              <div class="stat-icon" [style.background]="stat.color + '12'" [style.color]="stat.color">
                <span [innerHTML]="stat.icon"></span>
              </div>
              <span class="stat-trend" [class.up]="stat.trendUp" [class.down]="!stat.trendUp" *ngIf="stat.trend">
                <svg *ngIf="stat.trendUp" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                  <polyline points="17 6 23 6 23 12"/>
                </svg>
                <svg *ngIf="!stat.trendUp" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
                  <polyline points="17 18 23 18 23 12"/>
                </svg>
                {{ stat.trend }}
              </span>
            </div>
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.title }}</div>
            <div class="stat-sub">{{ stat.subtitle }}</div>
            <div class="stat-bar">
              <div class="stat-bar-fill" [style.width]="(i === 0 ? 80 : i === 1 ? 92 : i === 2 ? 15 : 60) + '%'" [style.background]="stat.color"></div>
            </div>
          </div>
        </section>

        <!-- Content Grid -->
        <section class="content-grid">

          <!-- Activity Chart -->
          <div class="panel chart-panel">
            <div class="panel-header">
              <div>
                <h2 class="panel-title">Actividad Semanal</h2>
                <p class="panel-sub">Ejecuciones completadas por dia</p>
              </div>
              <div class="period-tabs">
                <button class="period-tab" [class.active]="period === 'week'" (click)="period = 'week'">Semana</button>
                <button class="period-tab" [class.active]="period === 'month'" (click)="period = 'month'">Mes</button>
              </div>
            </div>
            <div class="chart-area">
              <div class="chart-y-axis">
                <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
              </div>
              <div class="chart-bars">
                <div class="chart-col" *ngFor="let d of chartData">
                  <div class="chart-bar-track">
                    <div class="chart-bar-fill"
                         [style.height]="d.percentage + '%'"
                         [style.background]="d.percentage > 80 ? 'var(--success)' : d.percentage > 50 ? 'var(--accent)' : 'var(--warning)'">
                    </div>
                  </div>
                  <span class="chart-label">{{ d.label }}</span>
                  <span class="chart-val">{{ d.value }}</span>
                </div>
              </div>
            </div>
            <div class="chart-legend">
              <span class="legend-item"><span class="legend-dot" style="background: var(--accent)"></span> Normal</span>
              <span class="legend-item"><span class="legend-dot" style="background: var(--success)"></span> Pico</span>
              <span class="legend-item"><span class="legend-dot" style="background: var(--warning)"></span> Bajo</span>
            </div>
          </div>

          <!-- Process Status -->
          <div class="panel status-panel">
            <div class="panel-header">
              <div>
                <h2 class="panel-title">Estado de Procesos</h2>
                <p class="panel-sub">Distribucion actual</p>
              </div>
            </div>
            <div class="status-list">
              <div class="status-row" *ngFor="let s of processStatuses">
                <div class="status-info">
                  <span class="status-dot" [style.background]="s.color" [style.box-shadow]="'0 0 8px ' + s.color + '60'"></span>
                  <span class="status-name">{{ s.label }}</span>
                </div>
                <div class="status-bar-track">
                  <div class="status-bar-fill" [style.width]="s.percent + '%'" [style.background]="s.color"></div>
                </div>
                <span class="status-count">{{ s.count }}</span>
              </div>
            </div>

            <div class="quick-actions">
              <h3 class="panel-sub" style="margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.65rem;">Acciones Rapidas</h3>
              <div class="action-grid">
                <button class="action-btn" *ngFor="let a of quickActions">
                  <span [innerHTML]="a.icon"></span>
                  {{ a.label }}
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Executions Table -->
        <section class="panel table-panel">
          <div class="panel-header">
            <div>
              <h2 class="panel-title">Ejecuciones Recientes</h2>
              <p class="panel-sub">Ultimas ejecuciones registradas en el sistema</p>
            </div>
            <div class="table-controls">
              <div class="filter-pills">
                <button class="pill" [class.active]="statusFilter === 'all'" (click)="statusFilter = 'all'">Todas</button>
                <button class="pill" [class.active]="statusFilter === 'completed'" (click)="statusFilter = 'completed'">Completadas</button>
                <button class="pill" [class.active]="statusFilter === 'running'" (click)="statusFilter = 'running'">En curso</button>
                <button class="pill" [class.active]="statusFilter === 'failed'" (click)="statusFilter = 'failed'">Fallidas</button>
              </div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Proceso</th>
                  <th>Estado</th>
                  <th>Duracion</th>
                  <th>Usuario</th>
                  <th>Fecha</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let log of filteredExecutions; let i = index"
                    [style.animation-delay]="(i * 0.05) + 's'"
                    [class.row-failed]="log.status === 'Failed'">
                  <td class="cell-id">#{{ log.id }}</td>
                  <td class="cell-process">
                    <span class="process-icon" [style.background]="getStatusColor(log.status) + '15'" [style.color]="getStatusColor(log.status)">
                      <span [innerHTML]="getProcessIcon(log.status)"></span>
                    </span>
                    {{ log.processName }}
                  </td>
                  <td>
                    <span class="badge" [ngClass]="'badge-' + log.status.toLowerCase()">
                      <span class="badge-dot"></span>{{ log.status }}
                    </span>
                  </td>
                  <td class="cell-duration">{{ log.duration }}</td>
                  <td class="cell-user">{{ log.user }}</td>
                  <td class="cell-time">{{ log.timestamp }}</td>
                  <td class="cell-actions">
                    <button class="row-action" title="Ver detalles">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

    :host {
      --bg: #070709;
      --surface: #0e0e12;
      --surface-raised: #16161c;
      --surface-hover: #1c1c24;
      --border: #1f1f28;
      --border-light: #2a2a35;
      --accent: #e8442d;
      --accent-hover: #f25a45;
      --accent-dim: #e8442d18;
      --accent-glow: #e8442d25;
      --steam: #66c0f4;
      --steam-dim: #66c0f415;
      --text-primary: #eeeae3;
      --text-secondary: #8a8680;
      --text-muted: #4a4742;
      --success: #00e87b;
      --success-dim: #00e87b15;
      --warning: #f0a030;
      --warning-dim: #f0a03015;
      --danger: #e8442d;
      --danger-dim: #e8442d15;
      --info: #66c0f4;
      --info-dim: #66c0f415;
      --sidebar-w: 260px;
      --sidebar-collapsed-w: 68px;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    .layout {
      display: flex;
      min-height: 100vh;
      background: var(--bg);
      color: var(--text-primary);
      font-family: 'DM Mono', monospace;
      overflow: hidden;
    }

    .sidebar {
      width: var(--sidebar-w);
      min-height: 100vh;
      background: var(--surface);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      z-index: 20;
      flex-shrink: 0;
    }

    .sidebar.collapsed { width: var(--sidebar-collapsed-w); }

    .sidebar-header {
      height: 64px;
      display: flex;
      align-items: center;
      padding: 0 20px;
      gap: 12px;
      border-bottom: 1px solid var(--border);
      overflow: hidden;
      white-space: nowrap;
    }

    .logo-label {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.1rem;
      letter-spacing: -0.02em;
      color: var(--text-primary);
    }

    .logo-label-mini {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 0.85rem;
      letter-spacing: -0.02em;
      color: var(--text-primary);
    }

    .nav-list {
      flex: 1;
      padding: 20px 12px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;
    }

    .nav-section-label {
      font-size: 0.6rem;
      color: var(--text-muted);
      letter-spacing: 0.15em;
      text-transform: uppercase;
      padding: 0 12px;
      margin-bottom: 8px;
      margin-top: 12px;
      white-space: nowrap;
    }

    .nav-section-label:first-child { margin-top: 0; }

    .nav-link {
      display: flex;
      align-items: center;
      padding: 10px 12px;
      gap: 12px;
      color: var(--text-secondary);
      text-decoration: none;
      border-radius: 3px;
      font-size: 0.82rem;
      font-weight: 400;
      transition: all 0.2s ease;
      position: relative;
      white-space: nowrap;
      overflow: hidden;
    }

    .nav-link:hover {
      background: var(--surface-hover);
      color: var(--text-primary);
    }

    .nav-link.active {
      background: var(--accent-dim);
      color: var(--text-primary);
    }

    .nav-link.active::before {
      content: '';
      position: absolute;
      left: 0;
      top: 6px;
      bottom: 6px;
      width: 2px;
      background: var(--accent);
      border-radius: 0 1px 1px 0;
    }

    .nav-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0.7;
    }

    .nav-link.active .nav-icon { opacity: 1; }

    .nav-badge {
      margin-left: auto;
      background: var(--accent);
      color: #fff;
      font-size: 0.62rem;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 2px;
      line-height: 1.3;
    }

    .sidebar-footer {
      padding: 12px;
      border-top: 1px solid var(--border);
    }

    .user-card {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      border-radius: 3px;
      transition: background 0.2s;
      overflow: hidden;
    }

    .user-card:hover { background: var(--surface-hover); }

    .user-avatar {
      width: 34px;
      height: 34px;
      border-radius: 3px;
      background: linear-gradient(135deg, var(--accent), #ff6b4a);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 0.72rem;
      flex-shrink: 0;
    }

    .user-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
      overflow: hidden;
    }

    .user-name {
      font-size: 0.78rem;
      font-weight: 500;
      color: var(--text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-role {
      font-size: 0.65rem;
      color: var(--text-muted);
    }

    .icon-btn {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      border-radius: 3px;
      transition: all 0.2s;
      flex-shrink: 0;
    }

    .icon-btn:hover {
      background: var(--surface-hover);
      color: var(--accent);
    }

    .collapse-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px;
      margin-top: 8px;
      background: transparent;
      border: 1px solid var(--border);
      color: var(--text-muted);
      cursor: pointer;
      border-radius: 3px;
      transition: all 0.2s;
    }

    .collapse-btn:hover {
      border-color: var(--accent);
      color: var(--accent);
    }

    .collapse-btn svg {
      transition: transform 0.3s ease;
    }

    .main {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      min-width: 0;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 32px;
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      background: rgba(7, 7, 9, 0.85);
      backdrop-filter: blur(12px);
      z-index: 10;
      gap: 16px;
      flex-wrap: wrap;
    }

    .page-title {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 1.25rem;
      letter-spacing: -0.02em;
      line-height: 1.2;
    }

    .page-subtitle {
      font-size: 0.72rem;
      color: var(--text-muted);
      margin-top: 3px;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .search-box {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: 3px;
      transition: border-color 0.2s;
    }

    .search-box:focus-within { border-color: var(--accent); }
    .search-box svg { color: var(--text-muted); flex-shrink: 0; }

    .search-box input {
      background: transparent;
      border: none;
      outline: none;
      color: var(--text-primary);
      font-family: 'DM Mono', monospace;
      font-size: 0.78rem;
      width: 180px;
    }

    .search-box input::placeholder { color: var(--text-muted); }

    .notification-btn {
      position: relative;
    }

    .notif-dot {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 7px;
      height: 7px;
      background: var(--accent);
      border-radius: 50%;
      border: 1.5px solid var(--surface);
    }

    .date-chip {
      font-size: 0.7rem;
      color: var(--text-muted);
      padding: 7px 14px;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: 3px;
      white-space: nowrap;
      text-transform: capitalize;
    }

    .stats-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      padding: 24px 32px 0;
    }

    .stat-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 3px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 0;
      position: relative;
      overflow: hidden;
      opacity: 0;
      animation: fadeUp 0.4s ease forwards;
      transition: border-color 0.2s, transform 0.2s;
    }

    .stat-card:hover {
      border-color: var(--border-light);
      transform: translateY(-2px);
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .stat-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }

    .stat-icon {
      width: 38px;
      height: 38px;
      border-radius: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-trend {
      font-size: 0.65rem;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      border-radius: 2px;
    }

    .stat-trend.up {
      color: var(--success);
      background: var(--success-dim);
    }

    .stat-trend.down {
      color: var(--danger);
      background: var(--danger-dim);
    }

    .stat-value {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.8rem;
      letter-spacing: -0.03em;
      line-height: 1;
    }

    .stat-label {
      font-size: 0.72rem;
      color: var(--text-secondary);
      margin-top: 6px;
      font-weight: 400;
    }

    .stat-sub {
      font-size: 0.62rem;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .stat-bar {
      width: 100%;
      height: 3px;
      background: var(--border);
      border-radius: 1px;
      margin-top: 14px;
      overflow: hidden;
    }

    .stat-bar-fill {
      height: 100%;
      border-radius: 1px;
      transition: width 1s ease;
    }

    .content-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 16px;
      padding: 16px 32px 0;
    }

    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 3px;
      padding: 22px;
    }

    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
      gap: 12px;
      flex-wrap: wrap;
    }

    .panel-title {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--text-primary);
    }

    .panel-sub {
      font-size: 0.68rem;
      color: var(--text-muted);
      margin-top: 3px;
    }

    .period-tabs {
      display: flex;
      gap: 2px;
      background: var(--surface-raised);
      border-radius: 3px;
      padding: 2px;
    }

    .period-tab {
      padding: 6px 14px;
      font-family: 'DM Mono', monospace;
      font-size: 0.7rem;
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      border-radius: 2px;
      transition: all 0.2s;
    }

    .period-tab.active {
      background: var(--accent-dim);
      color: var(--accent);
    }

    .period-tab:hover:not(.active) { color: var(--text-secondary); }

    .chart-area {
      display: flex;
      gap: 12px;
      height: 200px;
    }

    .chart-y-axis {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      font-size: 0.6rem;
      color: var(--text-muted);
      padding-bottom: 28px;
      min-width: 24px;
      text-align: right;
    }

    .chart-bars {
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 8px;
      position: relative;
    }

    .chart-bars::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 28px;
      background-image: repeating-linear-gradient(
        0deg,
        transparent,
        transparent calc(25% - 1px),
        var(--border) calc(25% - 1px),
        var(--border) 25%
      );
      opacity: 0.5;
      pointer-events: none;
    }

    .chart-col {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      height: 100%;
      justify-content: flex-end;
    }

    .chart-bar-track {
      width: 100%;
      max-width: 36px;
      flex: 1;
      display: flex;
      align-items: flex-end;
      position: relative;
      z-index: 2;
    }

    .chart-bar-fill {
      width: 100%;
      border-radius: 2px 2px 0 0;
      min-height: 4px;
      transition: height 0.8s cubic-bezier(0.4, 0, 0.2, 1);
      opacity: 0.85;
    }

    .chart-bar-fill:hover { opacity: 1; }

    .chart-label {
      font-size: 0.65rem;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .chart-val {
      font-size: 0.62rem;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .chart-legend {
      display: flex;
      gap: 16px;
      margin-top: 16px;
      padding-top: 14px;
      border-top: 1px solid var(--border);
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.65rem;
      color: var(--text-muted);
    }

    .legend-dot {
      width: 8px;
      height: 8px;
      border-radius: 2px;
      display: inline-block;
    }

    .status-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .status-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .status-info {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 110px;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .status-name {
      font-size: 0.75rem;
      color: var(--text-secondary);
    }

    .status-bar-track {
      flex: 1;
      height: 6px;
      background: var(--border);
      border-radius: 3px;
      overflow: hidden;
    }

    .status-bar-fill {
      height: 100%;
      border-radius: 3px;
      transition: width 1s ease;
    }

    .status-count {
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--text-primary);
      min-width: 28px;
      text-align: right;
      font-family: 'Syne', sans-serif;
    }

    .quick-actions {
      margin-top: 24px;
      padding-top: 18px;
      border-top: 1px solid var(--border);
    }

    .action-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .action-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: 3px;
      color: var(--text-secondary);
      font-family: 'DM Mono', monospace;
      font-size: 0.7rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .action-btn:hover {
      border-color: var(--accent);
      color: var(--accent);
      background: var(--accent-dim);
    }

    .table-panel {
      margin: 16px 32px 32px;
    }

    .table-controls {
      display: flex;
      gap: 8px;
    }

    .filter-pills {
      display: flex;
      gap: 4px;
      background: var(--surface-raised);
      border-radius: 3px;
      padding: 3px;
    }

    .pill {
      padding: 5px 12px;
      font-family: 'DM Mono', monospace;
      font-size: 0.68rem;
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      border-radius: 2px;
      transition: all 0.2s;
      white-space: nowrap;
    }

    .pill.active {
      background: var(--accent-dim);
      color: var(--accent);
    }

    .pill:hover:not(.active) { color: var(--text-secondary); }

    .table-wrap {
      overflow-x: auto;
      margin-top: 4px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th {
      text-align: left;
      padding: 10px 14px;
      font-size: 0.62rem;
      color: var(--text-muted);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      font-weight: 500;
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
    }

    td {
      padding: 12px 14px;
      font-size: 0.78rem;
      color: var(--text-secondary);
      border-bottom: 1px solid rgba(31, 31, 40, 0.5);
      vertical-align: middle;
    }

    tr { opacity: 0; animation: fadeUp 0.35s ease forwards; }

    tbody tr {
      transition: background 0.15s;
    }

    tbody tr:hover { background: var(--surface-hover); }
    tbody tr:hover td { color: var(--text-primary); }

    tr.row-failed { background: rgba(232, 68, 45, 0.03); }

    .cell-id {
      font-family: 'DM Mono', monospace;
      font-size: 0.72rem;
      color: var(--text-muted);
    }

    .cell-process {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 500;
      color: var(--text-primary);
      white-space: nowrap;
    }

    .process-icon {
      width: 28px;
      height: 28px;
      border-radius: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .cell-duration {
      font-family: 'DM Mono', monospace;
      font-size: 0.75rem;
    }

    .cell-user {
      font-size: 0.75rem;
    }

    .cell-time {
      font-size: 0.72rem;
      color: var(--text-muted);
      white-space: nowrap;
    }

    .cell-actions { width: 40px; }

    .row-action {
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      border-radius: 3px;
      transition: all 0.2s;
      opacity: 0;
    }

    tr:hover .row-action { opacity: 1; }
    .row-action:hover { background: var(--surface-raised); color: var(--accent); }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 2px;
      font-size: 0.68rem;
      font-weight: 500;
      white-space: nowrap;
    }

    .badge-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }

    .badge-completed { background: var(--success-dim); color: var(--success); }
    .badge-completed .badge-dot { background: var(--success); box-shadow: 0 0 6px var(--success); }

    .badge-running { background: var(--info-dim); color: var(--info); }
    .badge-running .badge-dot { background: var(--info); box-shadow: 0 0 6px var(--info); animation: pulse 1.5s infinite; }

    .badge-failed { background: var(--danger-dim); color: var(--danger); }
    .badge-failed .badge-dot { background: var(--danger); box-shadow: 0 0 6px var(--danger); }

    .badge-pending { background: var(--warning-dim); color: var(--warning); }
    .badge-pending .badge-dot { background: var(--warning); }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    @media (max-width: 1200px) {
      .content-grid { grid-template-columns: 1fr; }
      .stats-row { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      .sidebar {
        position: fixed;
        left: 0;
        top: 0;
        height: 100%;
        transform: translateX(-100%);
        transition: transform 0.3s ease;
        z-index: 100;
      }
      .sidebar:not(.collapsed) { transform: translateX(0); box-shadow: 4px 0 24px rgba(0,0,0,0.5); }
      .sidebar.collapsed { width: 0; border: none; overflow: hidden; }

      .main { margin-left: 0; }
      .header { padding: 16px 20px; }
      .stats-row { padding: 16px 20px 0; grid-template-columns: 1fr; }
      .content-grid { padding: 16px 20px 0; }
      .table-panel { margin: 16px 20px 24px; }

      .search-box input { width: 120px; }
      .date-chip { display: none; }
    }
  `]
})
export class DashboardComponent implements OnInit {
  sidebarCollapsed = false;
  currentDate = new Date();
  searchQuery = '';
  period = 'week';
  statusFilter = 'all';

  navItems: NavItem[] = [
    {
      label: 'Dashboard',
      active: true,
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>'
    },
    {
      label: 'Procesos',
      badge: 24,
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>'
    },
    {
      label: 'Ejecuciones',
      badge: 3,
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
    },
    {
      label: 'Scheduler',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
    },
    {
      label: 'Variables',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>'
    },
    {
      label: 'Logs',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'
    },
    {
      label: 'Auditoria',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    },
    {
      label: 'Configuracion',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09c-.658.003-1.25.396-1.51 1z"/></svg>'
    }
  ];

  stats: StatCard[] = [
    {
      title: 'Total Procesos',
      value: '24',
      subtitle: '2 nuevos esta semana',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09c-.658.003-1.25.396-1.51 1z"/></svg>',
      color: '#66c0f4',
      trend: '+2 esta semana',
      trendUp: true
    },
    {
      title: 'Ejecuciones Hoy',
      value: '142',
      subtitle: '12% mas que ayer',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
      color: '#00e87b',
      trend: '+12% vs ayer',
      trendUp: true
    },
    {
      title: 'Fallos Criticos',
      value: '3',
      subtitle: '1 menos que ayer',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      color: '#e8442d',
      trend: '-1 vs ayer',
      trendUp: true
    },
    {
      title: 'Tiempo Promedio',
      value: '45s',
      subtitle: 'Dentro del umbral',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
      color: '#f0a030',
      trend: '+5s lentitud',
      trendUp: false
    }
  ];

  chartData = [
    { label: 'Lun', value: 45, percentage: 45 },
    { label: 'Mar', value: 72, percentage: 72 },
    { label: 'Mie', value: 58, percentage: 58 },
    { label: 'Jue', value: 92, percentage: 92 },
    { label: 'Vie', value: 65, percentage: 65 },
    { label: 'Sab', value: 30, percentage: 30 },
    { label: 'Dom', value: 20, percentage: 20 },
  ];

  processStatuses = [
    { label: 'Activos', count: 18, percent: 75, color: '#00e87b' },
    { label: 'En pausa', count: 3, percent: 12, color: '#f0a030' },
    { label: 'Fallidos', count: 2, percent: 8, color: '#e8442d' },
    { label: 'En cola', count: 1, percent: 5, color: '#66c0f4' },
  ];

  quickActions = [
    { label: 'Nuevo proceso', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' },
    { label: 'Ejecutar ahora', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>' },
    { label: 'Ver reportes', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>' },
    { label: 'Exportar CSV', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' },
  ];

  executions: ExecutionLog[] = [
    { id: 1024, processName: 'Backup DB Diario', status: 'Completed', duration: '45s', timestamp: '10:30 AM', user: 'System' },
    { id: 1025, processName: 'Importacion CSV Usuarios', status: 'Running', duration: '12s...', timestamp: '10:45 AM', user: 'Admin' },
    { id: 1026, processName: 'Generacion Reporte Ventas', status: 'Failed', duration: '5s', timestamp: '09:15 AM', user: 'Scheduler' },
    { id: 1027, processName: 'Limpieza Logs Antiguos', status: 'Pending', duration: '---', timestamp: 'Programado', user: 'System' },
    { id: 1028, processName: 'Sincronizacion API Externa', status: 'Completed', duration: '2m 0s', timestamp: '08:00 AM', user: 'ServiceAcc' },
    { id: 1029, processName: 'Notificacion Batch Email', status: 'Completed', duration: '18s', timestamp: '07:45 AM', user: 'Scheduler' },
    { id: 1030, processName: 'Migracion Esquema v2.4', status: 'Failed', duration: '3s', timestamp: '06:30 AM', user: 'Admin' },
  ];

  get filteredExecutions(): ExecutionLog[] {
    if (this.statusFilter === 'all') return this.executions;
    return this.executions.filter(e => e.status.toLowerCase() === this.statusFilter);
  }

  constructor(private router: Router) {}

  ngOnInit(): void {}

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  logout() {
    if (confirm('Cerrar sesion?')) {
      this.router.navigate(['/login']);
    }
  }

  getStatusColor(status: string): string {
    const map: Record<string, string> = {
      'Completed': '#00e87b',
      'Running': '#66c0f4',
      'Failed': '#e8442d',
      'Pending': '#f0a030'
    };
    return map[status] || '#8a8680';
  }

  getProcessIcon(status: string): string {
    const map: Record<string, string> = {
      'Completed': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
      'Running': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
      'Failed': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      'Pending': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
    };
    return map[status] || '';
  }
}