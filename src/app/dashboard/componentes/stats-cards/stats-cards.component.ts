import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCard } from '../../models/stat-card.model';

@Component({
  selector: 'app-stats-cards',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="stats-row">
      <div class="stat-card" *ngFor="let stat of stats; let i = index"
           [style.animation-delay]="(i * 0.08) + 's'">
        <div class="stat-top">
          <div class="stat-icon" [style.background]="stat.color + '12'" [style.color]="stat.color">
            <div class="icon-dot" [style.background]="stat.color"></div>
          </div>
          <span class="stat-trend" [class.up]="stat.trendUp" [class.down]="!stat.trendUp" *ngIf="stat.trend">
            <svg *ngIf="stat.trendUp" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
            </svg>
            <svg *ngIf="!stat.trendUp" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>
            </svg>
            {{ stat.trend }}
          </span>
        </div>
        <div class="stat-value">{{ stat.value }}</div>
        <div class="stat-label">{{ stat.title }}</div>
        <div class="stat-sub">{{ stat.subtitle }}</div>
        <div class="stat-bar">
          <div class="stat-bar-fill" [style.width]="barWidths[i] + '%'" [style.background]="stat.color"></div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
    .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; padding: 24px 32px 0; }
    .stat-card { background: #0e0e12; border: 1px solid #1f1f28; border-radius: 3px; padding: 20px; display: flex; flex-direction: column; overflow: hidden; opacity: 0; animation: fadeUp 0.4s ease forwards; transition: border-color 0.2s, transform 0.2s; }
    .stat-card:hover { border-color: #2a2a35; transform: translateY(-2px); }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    .stat-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .stat-icon { width: 38px; height: 38px; border-radius: 3px; display: flex; align-items: center; justify-content: center; }
    .icon-dot { width: 12px; height: 12px; border-radius: 50%; }
    .stat-trend { font-size: 0.65rem; font-weight: 500; display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 2px; font-family: 'DM Mono', monospace; }
    .stat-trend.up { color: #00e87b; background: #00e87b15; }
    .stat-trend.down { color: #e8442d; background: #e8442d15; }
    .stat-value { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.8rem; letter-spacing: -0.03em; line-height: 1; color: #eeeae3; }
    .stat-label { font-size: 0.72rem; color: #8a8680; margin-top: 6px; font-weight: 400; font-family: 'DM Mono', monospace; }
    .stat-sub { font-size: 0.62rem; color: #4a4742; margin-top: 2px; font-family: 'DM Mono', monospace; }
    .stat-bar { width: 100%; height: 3px; background: #1f1f28; border-radius: 1px; margin-top: 14px; overflow: hidden; }
    .stat-bar-fill { height: 100%; border-radius: 1px; transition: width 1s ease; }
    @media (max-width: 1200px) { .stats-row { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 768px) { .stats-row { padding: 16px 20px 0; grid-template-columns: 1fr; } }
  `]
})
export class StatsCardsComponent {
  @Input() stats: StatCard[] = [];
  readonly barWidths = [80, 92, 15, 60];
}