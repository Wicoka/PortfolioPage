import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { Subscription } from 'rxjs';
import { LanguageService } from './i18n/language.service';
import {
  FALLBACK_LANGUAGE,
  isLanguage,
  Language,
  LanguageOption,
  PageCopy,
} from './i18n/translations';
import { ContactFormPayload, MainPageService } from './main-page.service';
import { Project } from './models/project.model';
import { SOCIAL_LINKS } from './social-links';

type SectionId = 'home' | 'websites' | 'work' | 'about' | 'contact';

type NavKey = keyof PageCopy['nav'];
type SubmitStatus = 'success' | 'error' | null;

// Required fields in DOM order; the first invalid one gets focus on a failed submit.
const REQUIRED_FIELDS = ['name', 'email', 'message'] as const;

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.scss'],
})
export class MainPageComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('home') home?: ElementRef<HTMLElement>;
  @ViewChild('websites') websites?: ElementRef<HTMLElement>;
  @ViewChild('work') work?: ElementRef<HTMLElement>;
  @ViewChild('about') about?: ElementRef<HTMLElement>;
  @ViewChild('contact') contact?: ElementRef<HTMLElement>;
  @ViewChild('main') main?: ElementRef<HTMLElement>;
  @ViewChild('menuToggle') menuToggle?: ElementRef<HTMLButtonElement>;

  readonly date = new Date();
  readonly experience = this.date.getFullYear() - 2018;

  readonly navItems: Array<SectionId & NavKey> = ['websites', 'work', 'about', 'contact'];

  readonly socialLinks = SOCIAL_LINKS;

  // `required` alone accepts a field with only spaces in it, which the server refuses. A string that
  // matches the whole value, because Angular also writes it to the native `pattern` attribute.
  readonly notBlank = '[\\s\\S]*\\S[\\s\\S]*';

  projects: Project[] = [];
  contactFormModel: ContactFormPayload = this.createEmptyContactForm();
  isSubmitting = false;
  // A status rather than a message, so the text follows a language switch.
  submitStatus: SubmitStatus = null;
  mobileMenuOpen = false;
  activeSection: SectionId = 'home';
  isHeaderElevated = false;

  private readonly isBrowser: boolean;
  private readonly prefersReducedMotion: boolean;
  private languageChanges?: Subscription;

  constructor(
    @Inject(PLATFORM_ID) platformId: object,
    private readonly route: ActivatedRoute,
    private readonly mainPageService: MainPageService,
    private readonly languageService: LanguageService,
    config: NgsRevealConfig
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.prefersReducedMotion =
      this.isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    config.duration = this.prefersReducedMotion ? 0 : 900;
    config.distance = this.prefersReducedMotion ? '0px' : '24px';
    config.easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
    config.reset = false;
    config.delay = 0;
  }

  get copy(): PageCopy {
    return this.languageService.copy;
  }

  get currentLanguage(): Language {
    return this.languageService.current;
  }

  get languages(): LanguageOption[] {
    return this.languageService.languages;
  }

  ngOnInit(): void {
    this.languageChanges = this.route.paramMap.subscribe((params) => {
      const language = params.get('language');
      this.languageService.use(isLanguage(language) ? language : FALLBACK_LANGUAGE);
      this.loadProjects();
    });
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      setTimeout(() => this.updateActiveSection(), 0);
    }
  }

  ngOnDestroy(): void {
    this.languageChanges?.unsubscribe();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isHeaderElevated = window.scrollY > 8;
    this.updateActiveSection();
  }

  // Escape closes the mobile menu and puts focus back on the button that opened it.
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.mobileMenuOpen) {
      return;
    }

    this.mobileMenuOpen = false;
    this.menuToggle?.nativeElement.focus();
  }

  // The link itself navigates; this only makes the pick stick for the next visit to `/`.
  rememberLanguage(language: Language): void {
    this.languageService.remember(language);
  }

  // With <base href="/"> a bare "#work" would point at the English page from /de and /hu.
  sectionHref(id: SectionId | 'main'): string {
    return `${this.languageService.currentPath}#${id}`;
  }

  // Lists are rebuilt on a language switch; tracking keeps the DOM nodes,
  // so ScrollReveal does not hide and re-animate cards that are already visible.
  trackById(_: number, item: { id: number }): number {
    return item.id;
  }

  trackByIndex(index: number): number {
    return index;
  }

  downloadCV(): void {
    this.mainPageService.downloadCV();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  // Header links are plain fragment links (so the URL and history stay right);
  // CSS scroll-behavior and scroll-padding-top handle the smooth scroll and header offset.
  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  // Moves focus along with the scroll, so keyboard and screen reader users continue from there.
  scrollToElement(id: SectionId): void {
    this.mobileMenuOpen = false;
    const element = this.sectionRef(id)?.nativeElement;

    element?.scrollIntoView({
      behavior: this.prefersReducedMotion ? 'auto' : 'smooth',
    });
    element?.focus({ preventScroll: true });
  }

  skipToContent(event: Event): void {
    event.preventDefault();
    this.main?.nativeElement.focus();
  }

  submitContactForm(form: NgForm, formElement: HTMLFormElement): void {
    if (this.isSubmitting) {
      return;
    }

    if (form.invalid) {
      form.control.markAllAsTouched();
      this.focusFirstInvalidField(form, formElement);
      return;
    }

    this.isSubmitting = true;
    this.submitStatus = null;

    this.mainPageService.sendContactMessage(this.contactFormModel).subscribe({
      next: () => {
        this.submitStatus = 'success';
        this.contactFormModel = this.createEmptyContactForm();
        form.resetForm(this.contactFormModel);
        this.isSubmitting = false;
      },
      error: () => {
        this.submitStatus = 'error';
        // If autofill put something in the honeypot, the visitor cannot see or clear it, and every
        // retry would be refused.
        this.contactFormModel.website = '';
        this.isSubmitting = false;
      },
    });
  }

  private focusFirstInvalidField(form: NgForm, formElement: HTMLFormElement): void {
    const firstInvalid = REQUIRED_FIELDS.find((name) => form.controls[name]?.invalid);

    const field = firstInvalid
      ? formElement.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      : null;

    // focus() alone scrolls just enough to show the field, which can leave it under the
    // sticky header; scrollIntoView respects scroll-padding-top.
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({
      block: 'center',
      behavior: this.prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  private loadProjects(): void {
    this.projects = this.mainPageService.getProjects(this.languageService.current);
  }

  private sectionRef(id: SectionId): ElementRef<HTMLElement> | undefined {
    switch (id) {
      case 'home':
        return this.home;
      case 'websites':
        return this.websites;
      case 'work':
        return this.work;
      case 'about':
        return this.about;
      case 'contact':
        return this.contact;
    }
  }

  private createEmptyContactForm(): ContactFormPayload {
    return {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      website: '',
    };
  }

  private updateActiveSection(): void {
    const sections: SectionId[] = ['home', 'websites', 'work', 'about', 'contact'];
    const scrolledToBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;

    // The last section is often shorter than the viewport, so it would never reach the probe line.
    if (scrolledToBottom) {
      this.activeSection = 'contact';
      return;
    }

    const probe = 180;

    for (const id of sections) {
      const element = this.sectionRef(id)?.nativeElement;

      if (!element) {
        continue;
      }

      const { top, bottom } = element.getBoundingClientRect();

      if (probe >= top && probe < bottom) {
        this.activeSection = id;
      }
    }
  }
}
