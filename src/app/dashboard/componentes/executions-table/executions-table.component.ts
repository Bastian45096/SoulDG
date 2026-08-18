import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExecutionLog } from '../../models/execution-log.model';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';
import { getStatusColor, getProcessIcon } from '../../utils/status.util';

@Component({
  selector: 'app-executions-table',
  standalone: true,
  imports: [CommonModule, StatusBadgeComponent],
  template: `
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
              <th>ID</th><th>Proceso</th><th>Estado</th><th>Duracion</th><th>Usuario</th><th>Fecha</th><th></th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let log of filtered; let i = index"
                [style.animation-delay]="(i * 0.05) + 's'"
                [class.row-failed]="log.status === 'Failed'">
              <td class="cell-id">#{{ log.id }}</td>
              <td class="cell-process">
                <span class="process-icon" [style.background]="getColor(log.status) + '15'" [style.color]="getColor(log.status)">
                  <span [innerHTML]="getIcon(log.status)"></span>
                </span>
                {{ log.processName }}
              </td>
              <td><app-status-badge [status]="log.status"></app-status-badge></td>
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
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
    .panel { background: #0e0e12; border: 1px solid #1f1f28; border-radius: 3px; padding: 22px; }
    .table-panel { margin: 16px 32px 32px; }
    .panel-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; gap: 12px; flex-wrap: wrap; }
    .panel-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.95rem; color: #eeeae3; }
    .panel-sub { font-size: 0.68rem; color: #4a4742; margin-top: 3px; font-family: 'DM Mono', monospace; }
    .table-controls { display: flex; gap: 8px; }
    .filter-pills { display: flex; gap: 4px; background: #16161c; border-radius: 3px; padding: 3px; }
    .pill { padding: 5px 12px; font-family: 'DM Mono', monospace; font-size: 0.68rem; background: transparent; border: none; color: #4a4742; cursor: pointer; border-radius: 2px; transition: all 0.2s; white-space: nowrap; }
    .pill.active { background: #e8442d18; color: #e8442d; }
    .pill:hover:not(.active) { color: #8a8680; }
    .table-wrap { overflow-x: auto; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 10px 14px; font-size: 0.62rem; color: #4a4742; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 500; border-bottom: 1px solid #1f1f28; white-space: nowrap; font-family: 'DM Mono', monospace; }
    td { padding: 12px 14px; font-size: 0.78rem; color: #8a8680; border-bottom: 1px solid rgba(31,31,40,0.5); vertical-align: middle; font-family: 'DM Mono', monospace; }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    tr { opacity: 0; animation: fadeUp 0.35s ease forwards; }
    tbody tr { transition: background 0.15s; }
    tbody tr:hover { background: #1c1c24; }
    tbody tr:hover td { color: #eeeae3; }
    tr.row-failed { background: rgba(232,68,45,0.03); }
    .cell-id { font-size: 0.72rem; color: #4a4742; }
    .cell-process { display: flex; align-items: center; gap: 10px; font-weight: 500; color: #eeeae3; white-space: nowrap; }
    .process-icon { width: 28px; height: 28px; border-radius: 3px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .cell-duration { font-size: 0.75rem; }
    .cell-user { font-size: 0.75rem; }
    .cell-time { font-size: 0.72rem; color: #4a4742; white-space: nowrap; }
    .cell-actions { width: 40px; }
    .row-action { width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; background: transparent; border: none; color: #4a4742; cursor: pointer; border-radius: 3px; transition: all 0.2s; opacity: 0; }
    tr:hover .row-action { opacity: 1; }
    .row-action:hover { background: #16161c; color: #e8442d; }
    @media (max-width: 768px) { .table-panel { margin: 16px 20px 24px; } }
  `]
})
export class ExecutionsTableComponent {
  @Input() executions: ExecutionLog[] = [];
  statusFilter = 'all';

  get filtered(): ExecutionLog[] {
    if (this.statusFilter === 'all') return this.executions;
    return this.executions.filter(e => e.status.toLowerCase() === this.statusFilter);
  }

  getColor(status: string): string {
    return getStatusColor(status);
  }

  getIcon(status: string): string {
    return getProcessIcon(status);
  }
}