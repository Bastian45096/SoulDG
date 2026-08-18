import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartDataPoint } from '../../models/chart-data.model';

@Component({
  selector: 'app-activity-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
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
                   [style.background]="d.percentage > 80 ? '#00e87b' : d.percentage > 50 ? '#e8442d' : '#f0a030'">
              </div>
            </div>
            <span class="chart-label">{{ d.label }}</span>
            <span class="chart-val">{{ d.value }}</span>
          </div>
        </div>
      </div>
      <div class="chart-legend">
        <span class="legend-item"><span class="legend-dot" style="background: #e8442d"></span> Normal</span>
        <span class="legend-item"><span class="legend-dot" style="background: #00e87b"></span> Pico</span>
        <span class="legend-item"><span class="legend-dot" style="background: #f0a030"></span> Bajo</span>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
    .panel { background: #0e0e12; border: 1px solid #1f1f28; border-radius: 3px; padding: 22px; }
    .panel-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; gap: 12px; flex-wrap: wrap; }
    .panel-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.95rem; color: #eeeae3; }
    .panel-sub { font-size: 0.68rem; color: #4a4742; margin-top: 3px; font-family: 'DM Mono', monospace; }
    .period-tabs { display: flex; gap: 2px; background: #16161c; border-radius: 3px; padding: 2px; }
    .period-tab { padding: 6px 14px; font-family: 'DM Mono', monospace; font-size: 0.7rem; background: transparent; border: none; color: #4a4742; cursor: pointer; border-radius: 2px; transition: all 0.2s; }
    .period-tab.active { background: #e8442d18; color: #e8442d; }
    .period-tab:hover:not(.active) { color: #8a8680; }
    .chart-area { display: flex; gap: 12px; height: 200px; }
    .chart-y-axis { display: flex; flex-direction: column; justify-content: space-between; font-size: 0.6rem; color: #4a4742; padding-bottom: 28px; min-width: 24px; text-align: right; font-family: 'DM Mono', monospace; }
    .chart-bars { flex: 1; display: flex; justify-content: space-between; align-items: flex-end; gap: 8px; position: relative; }
    .chart-bars::before { content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 28px; background-image: repeating-linear-gradient(0deg, transparent, transparent calc(25% - 1px), #1f1f28 calc(25% - 1px), #1f1f28 25%); opacity: 0.5; pointer-events: none; }
    .chart-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; justify-content: flex-end; }
    .chart-bar-track { width: 100%; max-width: 36px; flex: 1; display: flex; align-items: flex-end; position: relative; z-index: 2; }
    .chart-bar-fill { width: 100%; border-radius: 2px 2px 0 0; min-height: 4px; transition: height 0.8s cubic-bezier(0.4, 0, 0.2, 1); opacity: 0.85; }
    .chart-bar-fill:hover { opacity: 1; }
    .chart-label { font-size: 0.65rem; color: #4a4742; margin-top: 4px; font-family: 'DM Mono', monospace; }
    .chart-val { font-size: 0.62rem; color: #8a8680; font-weight: 500; font-family: 'DM Mono', monospace; }
    .chart-legend { display: flex; gap: 16px; margin-top: 16px; padding-top: 14px; border-top: 1px solid #1f1f28; }
    .legend-item { display: flex; align-items: center; gap: 6px; font-size: 0.65rem; color: #4a4742; font-family: 'DM Mono', monospace; }
    .legend-dot { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }
    @media (max-width: 768px) { .panel { padding: 16px; } }
  `]
})
export class ActivityChartComponent {
  @Input() chartData: ChartDataPoint[] = [];
  period = 'week';
}