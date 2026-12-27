import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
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
  readonly counts = PUBLICATION_COUNTS[this.locale.language];
  readonly languageName = this.locale.languages.find(entry => entry.code === this.locale.language)?.name;
}
