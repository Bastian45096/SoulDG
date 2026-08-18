import { Injectable } from '@angular/core';
import { StatCard } from '../models/stat-card.model';
import { ExecutionLog } from '../models/execution-log.model';
import { NavItem } from '../models/nav-item.model';
import { ChartDataPoint, ProcessStatus, QuickAction } from '../models/chart-data.model';

@Injectable({ providedIn: 'root' })
export class DashboardDataService {

  getNavItems(): NavItem[] {
    return [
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
  }

  getStats(): StatCard[] {
    return [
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
  }

  getChartData(): ChartDataPoint[] {
    return [
      { label: 'Lun', value: 45, percentage: 45 },
      { label: 'Mar', value: 72, percentage: 72 },
      { label: 'Mie', value: 58, percentage: 58 },
      { label: 'Jue', value: 92, percentage: 92 },
      { label: 'Vie', value: 65, percentage: 65 },
      { label: 'Sab', value: 30, percentage: 30 },
      { label: 'Dom', value: 20, percentage: 20 }
    ];
  }

  getProcessStatuses(): ProcessStatus[] {
    return [
      { label: 'Activos', count: 18, percent: 75, color: '#00e87b' },
      { label: 'En pausa', count: 3, percent: 12, color: '#f0a030' },
      { label: 'Fallidos', count: 2, percent: 8, color: '#e8442d' },
      { label: 'En cola', count: 1, percent: 5, color: '#66c0f4' }
    ];
  }

  getQuickActions(): QuickAction[] {
    return [
      { label: 'Nuevo proceso', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' },
      { label: 'Ejecutar ahora', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>' },
      { label: 'Ver reportes', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>' },
      { label: 'Exportar CSV', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' }
    ];
  }

  getExecutions(): ExecutionLog[] {
    return [
      { id: 1024, processName: 'Backup DB Diario', status: 'Completed', duration: '45s', timestamp: '10:30 AM', user: 'System' },
      { id: 1025, processName: 'Importacion CSV Usuarios', status: 'Running', duration: '12s...', timestamp: '10:45 AM', user: 'Admin' },
      { id: 1026, processName: 'Generacion Reporte Ventas', status: 'Failed', duration: '5s', timestamp: '09:15 AM', user: 'Scheduler' },
      { id: 1027, processName: 'Limpieza Logs Antiguos', status: 'Pending', duration: '---', timestamp: 'Programado', user: 'System' },
      { id: 1028, processName: 'Sincronizacion API Externa', status: 'Completed', duration: '2m 0s', timestamp: '08:00 AM', user: 'ServiceAcc' },
      { id: 1029, processName: 'Notificacion Batch Email', status: 'Completed', duration: '18s', timestamp: '07:45 AM', user: 'Scheduler' },
      { id: 1030, processName: 'Migracion Esquema v2.4', status: 'Failed', duration: '3s', timestamp: '06:30 AM', user: 'Admin' }
    ];
  }
}