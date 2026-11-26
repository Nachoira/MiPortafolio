import {
  siNextdotjs, siTypescript, siPostgresql, siCloudinary, siWhatsapp, siGooglegemini,
  siVercel, siRender, siReact, siTailwindcss, siNodedotjs, siNeon, siSpringboot,
  siGit, siPython, siSelenium, siPostman, siOpenjdk,
} from 'simple-icons';

type Ico = { path: string; hex: string };

export const logos: Record<string, Ico> = {
  'Next.js': siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  Tailwind: siTailwindcss,
  'Node.js': siNodedotjs,
  PostgreSQL: siPostgresql,
  Neon: siNeon,
  Cloudinary: siCloudinary,
  'WhatsApp API': siWhatsapp,
  'Gemini API': siGooglegemini,
  Vercel: siVercel,
  Render: siRender,
  Java: siOpenjdk,
  'Spring Boot': siSpringboot,
  Git: siGit,
  Python: siPython,
  Selenium: siSelenium,
  Postman: siPostman,
};

// Colores reales de cada marca (Java usa el naranja oficial)
const color = (n: string, i: Ico) => (n === 'Java' ? '#E76F00' : n === 'Neon' ? '#00B386' : n === 'Render' ? '#4351E8' : `#${i.hex}`);

export function colorDe(nombre: string): string {
  const i = logos[nombre];
  return i ? color(nombre, i) : '#1f4fd8';
}

export default function Icono({ nombre, tam = 16, conColor = true }: { nombre: string; tam?: number; conColor?: boolean }) {
  const i = logos[nombre];
  if (!i) return null;
  return (
    <svg viewBox="0 0 24 24" width={tam} height={tam} fill={conColor ? colorDe(nombre) : 'currentColor'} aria-hidden="true">
      <path d={i.path} />
    </svg>
  );
}
