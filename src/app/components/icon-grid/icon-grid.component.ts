import { Component, Input, inject } from '@angular/core';

import { Desktop } from '../../common/interfaces/desktop.schema';
import { DesktopConfigService } from '../desktop/desktop-config.service';
import { appComponents } from '../../app.config';

@Component({
  selector: 'app-icon-grid',
  standalone: true,
  imports: appComponents,
  templateUrl: './icon-grid.component.html',
  styleUrl: './icon-grid.component.scss',
})
export class IconGridComponent {
  @Input()
  iconGrid: Desktop;

  private desktopConfigService = inject(DesktopConfigService);

  protected desktopMode$ = this.desktopConfigService.desktopMode$;

  onClick(id: string): void {
    console.log(id);
  }
}
