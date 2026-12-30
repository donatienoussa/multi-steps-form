export interface Option<T = string> {
  label: string;
  value: T;
}

export const OPTIONS_PAYS: Option[] = [
  { label: 'Bénin', value: 'BJ' },
  { label: 'Canada', value: 'CA' },
  { label: 'France', value: 'FR' },
  { label: 'Suisse', value: 'CH' },
];

export const TYPES_COMPTE: Option[] = [
  { label: 'Particulier', value: 'particulier' },
  { label: 'Entreprise', value: 'entreprise' },
];
