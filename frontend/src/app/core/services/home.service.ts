import { Injectable } from '@angular/core';
import { CmsService } from './cms.service';

@Injectable({ providedIn: 'root' })
export class HomeService {
  constructor(private cms: CmsService) {}
  getHome() { return this.cms.home(); }
  getFeaturedServices() { return this.cms.services(); }
  mediaUrl(media: unknown) { return this.cms.mediaUrl(media); }
}
