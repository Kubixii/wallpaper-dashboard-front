import { Component, inject } from '@angular/core';

import { Desktop } from '../../common/interfaces/desktop.schema';
import { DesktopService } from './desktop.service';
import { Observable } from 'rxjs';
import { appComponents } from '../../app.config';

@Component({
  selector: 'app-desktop',
  standalone: true,
  imports: appComponents,
  templateUrl: './desktop.component.html',
  styleUrl: './desktop.component.scss',
})
export class DesktopComponent {
  private desktopService = inject(DesktopService);

  protected desktops$: Observable<Desktop[]> = this.desktopService.getDesktop();
}
