import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sigaram64.app',
  appName: 'Sigaram 64',
  webDir: 'dist',
  android: {
    backgroundColor: '#081331',
  },
  plugins: {
    SystemBars: {
      insetsHandling: 'native',
      initialViewportFitValueHint: 'contain',
      style: 'DARK',
      hidden: false,
    },
  },
};

export default config;
