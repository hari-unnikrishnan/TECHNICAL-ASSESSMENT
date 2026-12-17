import { Injectable } from '@angular/core';
import { InquiryPayload } from '../models/content.models';
import { CmsService } from './cms.service';

@Injectable({ providedIn: 'root' })
export class InquiryService {
  constructor(private cms: CmsService) {}
  submit(payload: InquiryPayload) { return this.cms.submitInquiry(payload); }
}
