import { Injectable } from '@angular/core';
import { CmsService } from './cms.service';

@Injectable({ providedIn: 'root' })
export class AboutCmsService {
  constructor(private cms: CmsService) {}
  getAbout() { return this.cms.about(); }
  mediaUrl(media: unknown) { return this.cms.mediaUrl(media); }
}
