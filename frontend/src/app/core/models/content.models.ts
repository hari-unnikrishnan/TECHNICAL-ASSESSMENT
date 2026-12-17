import { StrapiMedia } from './cms.models';

export interface Highlight { title: string; description: string; icon?: StrapiMedia | StrapiMedia[] | null; imageAltText?: string }
export interface HomePage { headline?: string; subheadline?: string; coverImage?: StrapiMedia | null; coverImageAltText?: string; coverImageUrl?: string; primaryActionText?: string; primaryActionUrl?: string; introTitle?: string; introDescription?: string; introImage?: StrapiMedia | null; introImageAltText?: string; highlights?: Highlight[]; servicesTitle?: string; servicesDescription?: string; whyTitle?: string; whyDescription?: string; whyItems?: Array<{title:string;description:string}>; statistics?: Array<{value:string;label:string}>; featuredVisualUrl?: string; contactTitle?: string; contactDescription?: string; contactActionText?: string }
export interface ServicePage { title?: string; subtitle?: string; description?: string; coverImage?: StrapiMedia | null }
export interface ServiceItem { id?: number; documentId?: string; title?: string; slug?: string; category?: string; summary?: string; detailedDescription?: string; displayOrder?: number; thumbnail?: StrapiMedia | null; thumbnailUrl?: string }
export interface Milestone { year?: string; title?: string; description?: string; image?: StrapiMedia | null }
export interface TeamMember { name?: string; designation?: string; role?: string; bio?: string; photo?: StrapiMedia | null; displayOrder?: number }
export interface AboutPage { organizationName?: string; pageHeading?: string; subtitle?: string; companyProfile?: string; companyDescription?: string; companyImage?: StrapiMedia | null; mission?: string; vision?: string; profileImage?: StrapiMedia | null; profileImageUrl?: string; milestones?: Milestone[]; team?: TeamMember[] }
export interface ContactPage { pageHeading?: string; subtitle?: string; description?: string; email?: string; phone?: string; address?: string; businessHours?: string; mapUrl?: string }
export interface InquiryPayload { fullName: string; email: string; phone?: string; subject: string; message: string }
