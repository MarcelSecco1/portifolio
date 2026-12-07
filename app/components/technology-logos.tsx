import {
  SiClickhouse,
  SiDocker,
  SiFilament,
  SiGo,
  SiInertia,
  SiLaravel,
  SiLivewire,
  SiMysql,
  SiPhp,
  SiRabbitmq,
  SiReact,
  SiRedis,
} from "@icons-pack/react-simple-icons";

const technologies = [
  { name: "Go", Icon: SiGo },
  { name: "PHP", Icon: SiPhp },
  { name: "Laravel", Icon: SiLaravel },
  { name: "React", Icon: SiReact },
  { name: "MySQL", Icon: SiMysql },
  { name: "Redis", Icon: SiRedis },
  { name: "RabbitMQ", Icon: SiRabbitmq },
  { name: "ClickHouse", Icon: SiClickhouse },
  { name: "Docker", Icon: SiDocker },
  { name: "Livewire", Icon: SiLivewire },
  { name: "Filament", Icon: SiFilament },
  { name: "Inertia", Icon: SiInertia },
];

export function TechnologyLogos() {
  return (
    <section className="section technology-section page-width" id="tecnologias" aria-labelledby="technology-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow">Tecnologias</p>
          <h2 id="technology-title">Ferramentas que fazem parte do meu trabalho</h2>
        </div>
        <p className="section-intro">
          Linguagens, frameworks e serviços que aparecem nos projetos desta página.
        </p>
      </div>

      <ul className="technology-grid" aria-label="Linguagens e ferramentas utilizadas">
        {technologies.map(({ name, Icon }) => (
          <li className="technology-item" key={name} data-reveal>
            <Icon className="technology-icon" size={21} aria-hidden="true" focusable="false" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
