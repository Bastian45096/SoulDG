import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProcessStatus } from '../../models/chart-data.model';

@Component({
  selector: 'app-process-status',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Estado de Procesos</h2>
          <p class="panel-sub">Distribucion actual</p>
        </div>
      </div>
      <div class="status-list">
        <div class="status-row" *ngFor="let s of statuses">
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
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
    .panel { background: #0e0e12; border: 1px solid #1f1f28; border-radius: 3px; padding: 22px; }
    .panel-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; gap: 12px; flex-wrap: wrap; }
    .panel-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.95rem; color: #eeeae3; }
    .panel-sub { font-size: 0.68rem; color: #4a4742; margin-top: 3px; font-family: 'DM Mono', monospace; }
    .status-list { display: flex; flex-direction: column; gap: 14px; }
    .status-row { display: flex; align-items: center; gap: 12px; }
    .status-info { display: flex; align-items: center; gap: 8px; min-width: 110px; }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .status-name { font-size: 0.75rem; color: #8a8680; font-family: 'DM Mono', monospace; }
    .status-bar-track { flex: 1; height: 6px; background: #1f1f28; border-radius: 3px; overflow: hidden; }
    .status-bar-fill { height: 100%; border-radius: 3px; transition: width 1s ease; }
    .status-count { font-size: 0.72rem; font-weight: 600; color: #eeeae3; min-width: 28px; text-align: right; font-family: 'Syne', sans-serif; }
  `]
})
export class ProcessStatusComponent {
  @Input() statuses: ProcessStatus[] = [];
}