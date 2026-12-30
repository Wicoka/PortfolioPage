import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./pages/main-page/main-page.module').then(
        (m) => m.MainPageModule
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      // Keeps the prerendered page on screen until the lazy route is ready.
      initialNavigation: 'enabledBlocking',
      // Makes a guard's redirect (`/` -> `/hu`) replace the history entry instead of adding one,
      // so Back leaves the site rather than landing on `/`.
      urlUpdateStrategy: 'eager',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
