import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { languageMatcher, preferredLanguageGuard } from './i18n/language-route';
import { MainPageComponent } from './main-page.component';

const routes: Routes = [
  {
    matcher: languageMatcher,
    canActivate: [preferredLanguageGuard],
    component: MainPageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainPageRoutingModule {}
