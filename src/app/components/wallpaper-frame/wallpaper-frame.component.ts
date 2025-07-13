import {
  BehaviorSubject,
  ReplaySubject,
  Subject,
  Subscription,
  combineLatest,
  of,
  startWith,
  switchMap,
  take,
  tap,
} from 'rxjs';
import {
  Component,
  ElementRef,
  HostBinding,
  OnDestroy,
  OnInit,
  ViewChild,
  inject,
} from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { WallpaperFrameService } from './wallpaper-frame.service';
import { commonAngularComponents } from '../../app.config';
import { fade } from '../../common/animations/swap-image';

const WALLPAPER_SWAP_TIMEOUT = 10_000;

@Component({
  selector: 'wd-wallpaper-frame',
  standalone: true,
  imports: commonAngularComponents,
  templateUrl: './wallpaper-frame.component.html',
  styleUrl: './wallpaper-frame.component.scss',
  animations: [fade],
})
export class WallpaperFrameComponent implements OnInit, OnDestroy {
  @ViewChild('primaryImage', { static: true })
  primaryImage: ElementRef<HTMLDivElement>;

  @ViewChild('swapImage', { static: true })
  swapImage: ElementRef<HTMLDivElement>;

  private wallpaperFrameService = inject(WallpaperFrameService);

  private requestWallpaper$ = new ReplaySubject<void>(1);

  private sub: Subscription;

  protected initialLoading = true;

  protected currentWallpaper$ = new ReplaySubject<string>(1);

  protected prevWallpaper$ = new ReplaySubject<string>(1);

  protected animationRunning: 'hidden' | 'visible';

  ngOnInit(): void {
    this.sub = this.requestWallpaper$
      .pipe(
        startWith(null),
        switchMap(() => this.wallpaperFrameService.getNextWallpaper()),
        tap(() => (this.animationRunning = 'visible')),
      )
      .subscribe((wallpaper) => {
        this.initialLoading = false;
        this.currentWallpaper$
          .pipe(take(1))
          .subscribe((w) => this.prevWallpaper$.next(w));

        this.primaryImage.nativeElement.style.backgroundImage = `url('${wallpaper}')`;

        this.currentWallpaper$.next(wallpaper);

        setTimeout(() => {
          this.animationRunning = 'hidden';
        }, 1001);

        // TODO ODKOMENTOWAĆ ŻEBY SIĘ ZMIENIAŁO, ALE DODAM MOŻE JAKIEŚ UI DO OPCJI I MOŻNA BĘDZIE WŁĄCZYĆ/WYŁĄCZYĆ I USTAWIĆ CO ILE (bo tak xd)
        setTimeout(() => {
          this.requestWallpaper$.next();
        }, WALLPAPER_SWAP_TIMEOUT);
      });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
