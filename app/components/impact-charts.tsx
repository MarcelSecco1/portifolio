"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const capacityData = [
  { scenario: "4 mil · Zipf", v3: 2499, v4: 14999 },
  { scenario: "50 mil · Zipf", v3: 1999, v4: 9998 },
  { scenario: "200 mil · Zipf", v3: 1499, v4: 9999 },
  { scenario: "1 mi · Zipf", v3: 1499, v4: 7999 },
  { scenario: "1 mi · uniforme", v3: 499, v4: 5999 },
];

const resourceData = [
  { phase: "Em repouso", decisionService: 0.9, mysql: 2.5 },
  { phase: "Lote de mudanças", decisionService: 32, mysql: 39 },
];

const logWorkerData = [
  { mode: "Serial anterior", batches: 1 },
  { mode: "Limite implementado", batches: 2 },
];

const number = (value: number) => value.toLocaleString("pt-BR");
const tooltipStyle = {
  backgroundColor: "#13100e",
  border: "1px solid rgba(243, 238, 233, 0.16)",
  borderRadius: 8,
  color: "#f3eee9",
};

export function ImpactCharts() {
  return (
    <section className="section impact-section page-width" id="impacto" aria-labelledby="impact-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow">Impacto técnico</p>
          <h2 id="impact-title">Mais capacidade, com decisões mais próximas do DNS.</h2>
        </div>
        <p className="section-intro">
          Benchmarks internos mostram os efeitos da arquitetura. Os gráficos separam capacidade de consumo medido.
        </p>
      </div>

      <div className="impact-grid">
        <article className="impact-card impact-capacity" data-reveal>
          <div className="impact-card-heading">
            <p className="project-category">Filter Engine + Decision Service · V3 × V4</p>
            <h3>Até 12× mais consultas por segundo</h3>
            <p>Com 1 milhão de domínios distribuídos uniformemente: 499 req/s na V3 e 5.999 req/s na V4.</p>
          </div>

          <figure className="chart-figure" aria-labelledby="capacity-chart-title">
            <figcaption id="capacity-chart-title">Capacidade por cenário de cache</figcaption>
            <div className="chart-frame" role="group" aria-label="Gráfico de capacidade da V3 e V4">
              <BarChart
                responsive
                style={{ width: "100%", height: "100%" }}
                data={capacityData}
                layout="vertical"
                margin={{ top: 8, right: 16, bottom: 4, left: 0 }}
                barGap={6}
                barSize={12}
              >
                <CartesianGrid stroke="#302923" strokeDasharray="3 4" horizontal={false} />
                <XAxis
                  type="number"
                  tickFormatter={(value: number) => `${number(Math.round(value / 1000))}k`}
                  tick={{ fill: "#92857b", fontSize: 11 }}
                  axisLine={{ stroke: "#302923" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="scenario"
                  width={112}
                  tick={{ fill: "#b9aea5", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => `${number(Number(value))} req/s`}
                  contentStyle={tooltipStyle}
                  labelStyle={{ color: "#f3eee9" }}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  height={32}
                  formatter={(value) => <span style={{ color: "var(--secondary)" }}>{value}</span>}
                />
                <Bar dataKey="v3" name="V3" fill="#81776f" radius={[0, 4, 4, 0]} isAnimationActive="auto" animationDuration={260} />
                <Bar dataKey="v4" name="V4 + Decision Service" fill="#f28c45" radius={[0, 4, 4, 0]} isAnimationActive="auto" animationDuration={260} />
              </BarChart>
            </div>
            <p className="chart-caption">
              Benchmark de 13/10/2026 no mesmo host (8 GB; Filter Engine e MySQL em 2 núcleos). Com 1 milhão de domínios uniformes, o cache hit foi de 0,4%; a capacidade exige perda ≤1% e p99 ≤50 ms. O desenho migrou para binlog em 19/10 sem alterar essa capacidade. O ganho pode aliviar a escala do cluster, mas não mede economia em reais.
            </p>
          </figure>
        </article>

        <article className="impact-card impact-resources" data-reveal>
          <div className="impact-card-heading">
            <p className="project-category">Decision Service · recursos</p>
            <h3>Consumo durante repouso e atualização em massa</h3>
            <p>Perfil V4 medido no FE de teste; sem comparação direta de custos com a V3.</p>
          </div>

          <figure className="chart-figure" aria-labelledby="resource-chart-title">
            <figcaption id="resource-chart-title">CPU média · percentual de 1 núcleo</figcaption>
            <div className="chart-frame chart-frame-compact" role="group" aria-label="CPU média do Decision Service e MySQL por fase">
              <BarChart
                responsive
                style={{ width: "100%", height: "100%" }}
                data={resourceData}
                margin={{ top: 8, right: 8, bottom: 4, left: -18 }}
                barGap={8}
                barSize={24}
              >
                <CartesianGrid stroke="#302923" strokeDasharray="3 4" vertical={false} />
                <XAxis
                  dataKey="phase"
                  tick={{ fill: "#b9aea5", fontSize: 10 }}
                  axisLine={{ stroke: "#302923" }}
                  tickLine={false}
                />
                <YAxis
                  unit="%"
                  tick={{ fill: "#92857b", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => `${number(Number(value))}%`}
                  contentStyle={tooltipStyle}
                  labelStyle={{ color: "#f3eee9" }}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  height={32}
                  formatter={(value) => <span style={{ color: "var(--secondary)" }}>{value}</span>}
                />
                <Bar dataKey="decisionService" name="Decision Service" fill="#f28c45" radius={[4, 4, 0, 0]} isAnimationActive="auto" animationDuration={260} />
                <Bar dataKey="mysql" name="MySQL" fill="#81776f" radius={[4, 4, 0, 0]} isAnimationActive="auto" animationDuration={260} />
              </BarChart>
            </div>
            <div className="resource-summary" aria-label="Memória RSS do Decision Service">
              <div><span>Em repouso</span><strong>297 MiB</strong></div>
              <div><span>Durante o lote</span><strong>315 MiB</strong></div>
              <div><span>Variação</span><strong>+18 MiB</strong></div>
            </div>
            <p className="chart-caption">
              Profiling de 19/10/2026 no FE de teste, com cerca de 1 milhão de entries. O lote alterou 130 mil linhas em 9 s; o pico em repouso de 26% foi uma amostra isolada, e o pico do serviço no lote foi 45%.
            </p>
          </figure>
        </article>

        <article className="impact-card impact-log-worker" data-reveal>
          <div className="impact-card-heading">
            <p className="project-category">Log Worker · ingestão</p>
            <h3>Logs processados fora do servidor principal</h3>
            <p>Parsing concorrente e escrita em batches deixam o fluxo de consultas DNS separado do processamento analítico.</p>
          </div>

          <figure className="chart-figure" aria-labelledby="worker-chart-title">
            <figcaption id="worker-chart-title">Flushes ClickHouse simultâneos por instância · máximo no código</figcaption>
            <div className="chart-frame chart-frame-compact" role="group" aria-label="Comparação de batches ClickHouse em paralelo">
              <BarChart
                responsive
                style={{ width: "100%", height: "100%" }}
                  data={logWorkerData}
                layout="vertical"
                margin={{ top: 8, right: 16, bottom: 4, left: 0 }}
                barSize={22}
              >
                <CartesianGrid stroke="#302923" strokeDasharray="3 4" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 2]}
                  ticks={[0, 1, 2]}
                  tick={{ fill: "#92857b", fontSize: 11 }}
                  axisLine={{ stroke: "#302923" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="mode"
                  width={130}
                  tick={{ fill: "#b9aea5", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => `${number(Number(value))} flushes`}
                  contentStyle={tooltipStyle}
                  labelStyle={{ color: "#f3eee9" }}
                />
                <Bar dataKey="batches" name="Flushes simultâneos" fill="#f28c45" radius={[0, 4, 4, 0]} isAnimationActive="auto" animationDuration={260} />
              </BarChart>
            </div>
            <p className="chart-caption">
              Antes, os flushes eram seriais; o código agora aceita até dois inserts concorrentes. A configuração do ambiente e o acompanhamento de CPU/memória ainda constam pendentes, então este limite não representa uma medição de redução no servidor principal.
            </p>
          </figure>
        </article>
      </div>
    </section>
  );
}
