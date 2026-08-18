import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../services/dashboard-data.service';

import { SidebarComponent } from '../componentes/sidebar/sidebar.component';
import { TopbarComponent } from '../componentes/topbar/topbar.component';
import { StatsCardsComponent } from '../componentes/stats-cards/stats-cards.component';
import { ActivityChartComponent } from '../componentes/activity-chart/activity-chart.component';
import { ProcessStatusComponent } from '../componentes/process-status/process-status.component';
import { QuickActionsComponent } from '../componentes/quick-actions/quick-actions.component';
import { ExecutionsTableComponent } from '../componentes/executions-table/executions-table.component';

import { StatCard } from '../models/stat-card.model';
import { ExecutionLog } from '../models/execution-log.model';
import { NavItem } from '../models/nav-item.model';
import { ChartDataPoint, ProcessStatus, QuickAction } from '../models/chart-data.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    TopbarComponent,
    StatsCardsComponent,
    ActivityChartComponent,
    ProcessStatusComponent,
    QuickActionsComponent,
    ExecutionsTableComponent
  ],
  template: `
    <div class="layout">
      <app-sidebar
        [collapsed]="sidebarCollapsed"
        [navItems]="navItems"
        (toggle)="sidebarCollapsed = !sidebarCollapsed">
      </app-sidebar>

      <main class="main">
        <app-topbar [currentDate]="currentDate"></app-topbar>

        <app-stats-cards [stats]="stats"></app-stats-cards>

        <section class="content-grid">
          <app-activity-chart [chartData]="chartData"></app-activity-chart>
          <div class="right-panel">
            <app-process-status [statuses]="processStatuses"></app-process-status>
            <app-quick-actions [actions]="quickActions"></app-quick-actions>
          </div>
        </section>

        <app-executions-table [executions]="executions"></app-executions-table>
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
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    .layout { display: flex; min-height: 100vh; background: var(--bg); color: var(--text-primary); font-family: 'DM Mono', monospace; overflow: hidden; }
    .main { flex: 1; overflow-y: auto; overflow-x: hidden; min-width: 0; }
    .content-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 16px; padding: 16px 32px 0; }
    .right-panel { background: #0e0e12; border: 1px solid #1f1f28; border-radius: 3px; padding: 22px; }
    @media (max-width: 1200px) { .content-grid { grid-template-columns: 1fr; } }
    @media (max-width: 768px) { .content-grid { padding: 16px 20px 0; } }
  `]
})
export class DashboardComponent implements OnInit {
  sidebarCollapsed = false;
  currentDate = new Date();

  navItems: NavItem[] = [];
  stats: StatCard[] = [];
  chartData: ChartDataPoint[] = [];
  processStatuses: ProcessStatus[] = [];
  quickActions: QuickAction[] = [];
  executions: ExecutionLog[] = [];

  constructor(private dataService: DashboardDataService) {}

  ngOnInit(): void {
    this.navItems = this.dataService.getNavItems();
    this.stats = this.dataService.getStats();
    this.chartData = this.dataService.getChartData();
    this.processStatuses = this.dataService.getProcessStatuses();
    this.quickActions = this.dataService.getQuickActions();
    this.executions = this.dataService.getExecutions();
  }
}