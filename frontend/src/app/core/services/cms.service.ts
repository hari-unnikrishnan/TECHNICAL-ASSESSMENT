import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AboutPage, ContactPage, HomePage, InquiryPayload, ServiceItem, ServicePage } from '../models/content.models';

@Injectable({ providedIn: 'root' })
export class CmsService {
  constructor(private http: HttpClient) {}

  home() { return this.http.get<{data: HomePage}>(`${environment.apiUrl}/home-page`, {params:{populate:'*'}}).pipe(map(r => this.normalize(r.data))); }
  servicePage() { return this.http.get<{data: ServicePage}>(`${environment.apiUrl}/service-page`, {params:{populate:'*'}}).pipe(map(r => this.normalize(r.data))); }
  services() { return this.http.get<{data: ServiceItem[]}>(`${environment.apiUrl}/service-items`, {params:{populate:'*','sort':'displayOrder:asc'}}).pipe(map(r => r.data.map(x => this.normalize(x)))); }
  about() { return this.http.get<{data: AboutPage}>(`${environment.apiUrl}/about-page`, {params:{populate:'*'}}).pipe(map(r => this.normalize(r.data))); }
  contact() { return this.http.get<{data: ContactPage}>(`${environment.apiUrl}/contact-page`, {params:{populate:'*'}}).pipe(map(r => this.normalize(r.data))); }
  submitInquiry(payload: InquiryPayload) { return this.http.post(`${environment.apiUrl}/inquiries`, { data: payload }); }
  mediaUrl(media: unknown): string {
    if (typeof media === 'string') return media;
    const m = media as {url?:string} | null;
    if (!m?.url) return '';
    return m.url.startsWith('http') ? m.url : `${environment.strapiUrl}${m.url}`;
  }
  private normalize<T>(value: T): T {
    if (!value || typeof value !== 'object') return value;
    const record = value as Record<string, unknown>;
    if ('attributes' in record && record['attributes']) return this.normalize(record['attributes'] as T);
    const out: Record<string, unknown> = {};
    Object.entries(record).forEach(([k,v]) => {
      if (v && typeof v === 'object' && 'data' in (v as object)) {
        const data = (v as {data: unknown}).data;
        out[k] = Array.isArray(data) ? data.map(x => this.normalize(x)) : data ? this.normalize(data) : null;
      } else if (Array.isArray(v)) out[k] = v.map(x => this.normalize(x));
      else if (v && typeof v === 'object') out[k] = this.normalize(v);
      else out[k] = v;
    });
    return out as T;
  }
}
