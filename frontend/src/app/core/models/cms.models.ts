export interface StrapiMedia { url?: string; alternativeText?: string; name?: string; width?: number; height?: number }
export interface StrapiRelation<T> { data?: T | T[] | null }
export interface StrapiEntity<T> { id: number; documentId?: string; attributes?: T }
