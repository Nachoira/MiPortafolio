import Icono, { colorDe } from './Icono';

const grupos: { titulo: string; items: string[] }[] = [
  { titulo: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind'] },
  { titulo: 'Backend', items: ['Node.js', 'Java', 'Spring Boot'] },
  { titulo: 'Datos', items: ['PostgreSQL', 'Neon'] },
  { titulo: 'Integraciones', items: ['WhatsApp API', 'Gemini API', 'Cloudinary'] },
  { titulo: 'Calidad', items: ['Python', 'Selenium', 'Postman'] },
  { titulo: 'Despliegue', items: ['Vercel', 'Render', 'Git'] },
];

export default function Tecnologias() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {grupos.map((g) => (
        <div key={g.titulo} className="grupo-tec">
          <h3>{g.titulo}</h3>
          <ul>
            {g.items.map((n) => (
              <li key={n} className="tec" style={{ ['--c' as string]: colorDe(n) }}>
                <span className="tec-logo"><Icono nombre={n} tam={26} /></span>
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
