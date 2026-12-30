import Aura from '@primeuix/themes/aura';
import type { PrimeNGConfigType } from 'primeng/config';
import { PRIMEUI_LICENSE } from './primeng.license';

export const primengConfig: PrimeNGConfigType = {
  license: PRIMEUI_LICENSE,
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: '.dark',
      cssLayer: {
        name: 'primeng',
        order: 'theme, base, primeng, components, utilities',
      },
    },
  },
};
