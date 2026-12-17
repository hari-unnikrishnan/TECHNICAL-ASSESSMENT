import { Injectable } from '@angular/core';
import { CmsService } from './cms.service';

@Injectable({ providedIn: 'root' })
export class ServiceCmsService {
  constructor(private cms: CmsService) {}
  getPage() { return this.cms.servicePage(); }
  getServices() { return this.cms.services(); }
  mediaUrl(media: unknown) { return this.cms.mediaUrl(media); }
}
