import { Injectable } from '@angular/core';
import { CmsService } from './cms.service';

@Injectable({ providedIn: 'root' })
export class ContactCmsService {
  constructor(private cms: CmsService) {}
  getContact() { return this.cms.contact(); }
  mediaUrl(media: unknown) { return this.cms.mediaUrl(media); }
}
