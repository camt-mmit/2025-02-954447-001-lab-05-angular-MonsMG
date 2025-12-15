import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  protected readonly title = signal('week-05');

  onThemeChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const value = select.value;
    this.document.documentElement.style.colorScheme = value === 'system' ? 'light dark' : value;
  }
}
