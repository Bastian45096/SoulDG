import { Component } from '@angular/core';

@Component({
  selector: 'app-login-logo',
  standalone: true,
  template: `
    <div class="logo-container">
      <svg viewBox="0 0 240 260" width="110" height="130" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ubuntuCore" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#E95420;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#C74018;stop-opacity:1" />
          </linearGradient>
          <linearGradient id="fusionGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" style="stop-color:#E95420;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#DD0031;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#C3002F;stop-opacity:1" />
          </linearGradient>
          <filter id="intenseGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="softShadow">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.5"/>
          </filter>
        </defs>
        <path d="M120 40 A 80 80 0 0 1 185 160 L 170 170 A 65 65 0 0 0 120 55 A 65 65 0 0 0 70 170 L 55 160 A 80 80 0 0 1 120 40 Z" fill="url(#ubuntuCore)" opacity="0.9" filter="url(#intenseGlow)" />
        <circle cx="120" cy="55" r="8" fill="#fff" filter="url(#intenseGlow)" />
        <circle cx="75" cy="130" r="8" fill="#fff" opacity="0.9" />
        <circle cx="165" cy="130" r="8" fill="#fff" opacity="0.9" />
        <path d="M120 55 L 165 130 L 155 210 L 120 235 L 85 210 L 75 130 Z" fill="none" stroke="url(#fusionGrad)" stroke-width="12" stroke-linejoin="round" filter="url(#softShadow)" />
        <path d="M120 85 L 145 140 L 135 190 L 120 205 L 105 190 L 95 140 Z" fill="#DD0031" opacity="0.8" />
        <line x1="120" y1="55" x2="120" y2="85" stroke="#FF8C00" stroke-width="2" stroke-dasharray="4 2" opacity="0.6" />
        <line x1="75" y1="130" x2="95" y2="140" stroke="#FF8C00" stroke-width="2" stroke-dasharray="4 2" opacity="0.6" />
        <line x1="165" y1="130" x2="145" y2="140" stroke="#FF8C00" stroke-width="2" stroke-dasharray="4 2" opacity="0.6" />
      </svg>
    </div>
  `,
  styles: [`
    .logo-container {
      margin-bottom: 1.5rem;
      animation: floatLogo 6s ease-in-out infinite;
      display: inline-block;
    }
    @keyframes floatLogo {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }
  `]
})
export class LoginLogoComponent {}