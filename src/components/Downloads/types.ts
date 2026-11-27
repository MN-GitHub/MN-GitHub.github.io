export type Language = 'de' | 'en';

export interface DocumentEntry {
    id: string;
    name: string;
    category: string;
    extension: string;
    size: number;
    url: string;
}