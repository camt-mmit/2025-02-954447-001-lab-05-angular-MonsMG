import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-status',
  imports: [DatePipe],
  templateUrl: './status.html',
  styleUrl: './status.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Status {
  protected readonly userAgent = navigator.userAgent;
  protected readonly languages = navigator.languages.join(', ');
  protected readonly isCookieEnabled = navigator.cookieEnabled;
  protected readonly logicalProcessors = navigator.hardwareConcurrency;
  protected readonly maxTouchPoints = navigator.maxTouchPoints;
  
  protected readonly currentTime = signal(new Date());

  constructor() {
    setInterval(() => {
      this.currentTime.set(new Date());
    }, 1000);
  }
}
