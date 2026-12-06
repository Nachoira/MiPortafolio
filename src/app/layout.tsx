import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/bricolage-grotesque/wdth.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/700.css';
import '@fontsource/caveat/600.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ignacio Iramain | Software a medida para tu empresa',
  description:
    'Desarrollador junior de sistemas a medida en Concepción, Tucumán. Software a medida para empresas de cualquier rubro: sistemas de gestión, aplicaciones web, automatizaciones e integraciones.',
  openGraph: {
    title: 'Ignacio Iramain | Software a medida para tu empresa',
    description:
      'Software a medida para empresas de cualquier rubro. Mirá los proyectos funcionando.',
    locale: 'es_AR',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#17233B',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
