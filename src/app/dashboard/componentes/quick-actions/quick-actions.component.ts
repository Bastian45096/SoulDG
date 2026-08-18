import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuickAction } from '../../models/chart-data.model';

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="quick-actions">
      <h3 class="section-label">Acciones Rapidas</h3>
      <div class="action-grid">
        <button class="action-btn" *ngFor="let a of actions">
          <span [innerHTML]="a.icon"></span>
          {{ a.label }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .quick-actions { margin-top: 24px; padding-top: 18px; border-top: 1px solid #1f1f28; }
    .section-label { margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.65rem; color: #4a4742; font-family: 'DM Mono', monospace; }
    .action-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .action-btn { display: flex; align-items: center; gap: 8px; padding: 10px 12px; background: #16161c; border: 1px solid #1f1f28; border-radius: 3px; color: #8a8680; font-family: 'DM Mono', monospace; font-size: 0.7rem; cursor: pointer; transition: all 0.2s; }
    .action-btn:hover { border-color: #e8442d; color: #e8442d; background: #e8442d18; }
  `]
})
export class QuickActionsComponent {
  @Input() actions: QuickAction[] = [];
}