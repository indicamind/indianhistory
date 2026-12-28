import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { PUBLICATION_COUNTS } from '../../data/publication-counts.generated';
import { LocaleService } from '../../i18n/locale.service';

@Component({
  selector: 'app-publication-counts',
  imports: [DecimalPipe],
  templateUrl: './publication-counts.component.html',
  styleUrl: './publication-counts.component.css',
})
export class PublicationCountsComponent {
  readonly locale = inject(LocaleService);
  readonly expanded = signal(false);
  readonly languages = this.locale.languages.map(language => ({
    ...language,
    counts: PUBLICATION_COUNTS[language.code],
  }));
  readonly current = this.languages.find(language => language.code === this.locale.language) ?? this.languages[0];
  readonly columns = [
    { key: 'total', label: this.locale.translate('Total') },
    { key: 'articles', label: this.locale.translate('Articles') },
    { key: 'blogs', label: this.locale.navigation.blogs },
    { key: 'scriptures', label: this.locale.translate('Scriptures') },
    { key: 'reviews', label: this.locale.translate('Book reviews') },
    { key: 'lessons', label: this.locale.translate('Sanskrit lessons') },
  ] as const;
}
