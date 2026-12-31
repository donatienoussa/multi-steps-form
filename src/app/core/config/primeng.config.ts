import Aura from '@primeuix/themes/aura';
import type { PrimeNGConfigType } from 'primeng/config';

export const primengConfig: PrimeNGConfigType = {
  license:
    'eyJpZCI6Ijg4MGE0N2FkLTFmNzctNDhlMi1hODZhLWJkZTc4YmY3OGIzNCIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTg2NjExMDcsImV4cCI6MTgzMDE5NzEwN30.EFgLYj4Y1nsge581eKyOBZJMsyEeE8GjQcpOSr6LW03nhmSoI31Q5Po7VLUTmsjeOabnOeHeq29yUK_CHVRpAw',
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
