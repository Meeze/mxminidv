import { Medium, Delivery, Profile } from '../component/content';
interface SiteConfig {
  readonly brand: string;
  readonly logo: string;
  readonly tape: string;
  readonly media: readonly [Medium, ...Medium[]];
  readonly delivery: readonly [Delivery, ...Delivery[]];
  readonly profiles: readonly Profile[];
  readonly contactEmail: string | null;
  readonly inquiryEndpoint: `/${string}` | null;
  readonly legal: {
    readonly name: string;
    readonly address: string;
    readonly details: string;
  } | null;
}

export const siteConfig: SiteConfig = {
  brand: 'MxMedia',
  logo: 'mx.svg',
  tape: 'sommer.webp',
  media: ['minidv', 'vhs', 'other'],
  delivery: ['download', 'usb', 'undecided'],
  profiles: [],
  contactEmail: null,
  inquiryEndpoint: null,
  legal: null,
};
