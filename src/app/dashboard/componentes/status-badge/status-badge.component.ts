import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [ngClass]="'badge-' + status.toLowerCase()">
      <span class="badge-dot"></span>{{ status }}
    </span>
  `,
  styles: [`
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 2px;
      font-size: 0.68rem;
      font-weight: 500;
      white-space: nowrap;
      font-family: 'DM Mono', monospace;
    }
    .badge-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }
    .badge-completed { background: #00e87b15; color: #00e87b; }
    .badge-completed .badge-dot { background: #00e87b; box-shadow: 0 0 6px #00e87b; }
    .badge-running { background: #66c0f415; color: #66c0f4; }
    .badge-running .badge-dot { background: #66c0f4; box-shadow: 0 0 6px #66c0f4; animation: pulse 1.5s infinite; }
    .badge-failed { background: #e8442d15; color: #e8442d; }
    .badge-failed .badge-dot { background: #e8442d; box-shadow: 0 0 6px #e8442d; }
    .badge-pending { background: #f0a03015; color: #f0a030; }
    .badge-pending .badge-dot { background: #f0a030; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
  `]
})
export class StatusBadgeComponent {
  @Input() status: string = '';
}