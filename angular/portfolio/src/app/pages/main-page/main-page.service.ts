import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Language, ProjectId, TRANSLATIONS } from './i18n/translations';
import { Project, ProjectLink } from './models/project.model';

export interface ContactFormPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  // Honeypot: hidden from visitors, so only bots fill it in. The server refuses it when set.
  website: string;
}

@Injectable({
  providedIn: 'root',
})
export class MainPageService {
  // Vercel function, see api/contact.mjs.
  private readonly contactEndpoint = '/api/contact';

  constructor(private http: HttpClient) {}

  downloadCV() {
    const fileUrl = 'assets/Viktor_Szoke_CV.pdf';
    const fileName = 'Viktor_Szoke_CV.pdf';

    this.http.get(fileUrl, { responseType: 'blob' }).subscribe((blob: Blob) => {
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = fileName;
      link.click();
    });
  }

  getProjects(language: Language): Project[] {
    const copy = TRANSLATIONS[language].projects;
    return projects.map((project) => ({ ...project, ...copy[project.id] }));
  }

  sendContactMessage(payload: ContactFormPayload): Observable<void> {
    return this.http.post<void>(this.contactEndpoint, payload);
  }
}

// Language-independent project data; titles and descriptions live in i18n/translations.ts.
interface ProjectMeta {
  id: ProjectId;
  tags: string[];
  // Decorative illustration (16:10, adapts to dark mode on its own).
  image: string;
  // Only for projects with a public site; the card then links to it.
  link?: ProjectLink;
}

// Live products first, then the client work.
const projects: ProjectMeta[] = [
  {
    id: 4,
    tags: ['Angular', 'Firebase', 'Community'],
    image: 'assets/illustrations/how-long-to-build.svg',
    link: { href: 'https://www.howlongtobuild.eu', label: 'howlongtobuild.eu' },
  },
  {
    id: 5,
    tags: ['Angular', 'Signals', 'ECharts'],
    image: 'assets/illustrations/wealthcalc.svg',
    link: { href: 'https://www.wealthcalc.eu', label: 'wealthcalc.eu' },
  },
  {
    id: 1,
    tags: ['Angular', 'Crypto', 'Backtesting'],
    image: 'assets/illustrations/backtester.svg',
  },
  {
    id: 2,
    tags: ['Angular', 'IoT', 'Dashboards'],
    image: 'assets/illustrations/field-monitoring.svg',
    link: { href: 'https://dfarm.eu', label: 'dfarm.eu' },
  },
  {
    id: 3,
    tags: ['Angular', 'Industrial UX', 'Machine UI'],
    image: 'assets/illustrations/machine-interface.svg',
  },
];
