export type Language = 'de' | 'en';
export type Medium = 'minidv' | 'vhs' | 'other';
export type Delivery = 'download' | 'usb' | 'undecided';
export interface Link {
  readonly label: string;
  readonly path: string;
  readonly fragment?: string;
}
export interface Profile {
  readonly label: string;
  readonly href: `https://${string}`;
}
export interface Step {
  readonly icon: 'package' | 'cassette-tape' | 'cloud-download';
  readonly title: string;
  readonly text: string;
}
export interface Stage {
  readonly eyebrow: string;
  readonly headline: string;
  readonly accent: string;
  readonly text: string;
  readonly image: string;
  readonly alt: string;
  readonly primary: Link;
  readonly secondary: Link;
}
export interface Inquiry {
  readonly name: string;
  readonly email: string;
  readonly medium: Medium;
  readonly quantity: number;
  readonly delivery: Delivery;
  readonly message: string;
  readonly language: Language;
}
export interface InquiryLabels {
  readonly form: Readonly<
    Record<
      | 'format'
      | 'name'
      | 'title'
      | 'email'
      | 'amount'
      | 'output'
      | 'note'
      | 'nameError'
      | 'amountError'
      | 'mailError'
      | 'saved'
      | 'save'
      | 'offline'
      | 'again'
      | 'error'
      | 'pending'
      | 'submit'
      | 'done',
      string
    >
  >;
  readonly services: {
    readonly medium: Readonly<Record<Medium, string>>;
    readonly delivery: Readonly<Record<Delivery, string>>;
  };
}
