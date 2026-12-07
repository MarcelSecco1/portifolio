# Portfólio de Marcel Secco

Site pessoal feito em Next.js para apresentar minha trajetória em desenvolvimento de software, infraestrutura e sistemas ligados a DNS.

## O que você encontra aqui

- Apresentação profissional e links de contato.
- Projetos como ActiveNet Directory Sync, ActiveNet Agent, Decision Service, Log Worker, DNSQueryPulse e AcademyTeam.
- Gráficos de capacidade e consumo de recursos dos projetos. Os valores exibidos são mantidos no código do componente de gráficos.
- Logos de linguagens e ferramentas usadas nos projetos.
- Layout responsivo com tema escuro, detalhes em laranja e animações que respeitam a preferência por movimento reduzido.

## Tecnologias

- Next.js com App Router
- React e TypeScript
- Recharts para os gráficos
- Simple Icons para os logos
- CSS para layout e animações

## Requisitos

- Node.js 20.9 ou superior
- npm

O projeto não exige variáveis de ambiente para rodar localmente.

## Desenvolvimento local

```sh
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Comandos

| Comando | Uso |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção |
| `npm run start` | Inicia a build de produção já gerada |

Para conferir a versão de produção localmente:

```sh
npm run build
npm run start
```

## Estrutura

```text
app/
  components/       Componentes do portfólio e dos gráficos
  globals.css       Estilos, responsividade e animações
  layout.tsx        Layout raiz e metadados
  page.tsx          Conteúdo principal e lista de projetos
.github/
  workflows/
    ci-cd.yml       Validação e deploy na Vercel
```

Os textos e projetos ficam em `app/page.tsx`; os dados dos gráficos em `app/components/impact-charts.tsx`; e a lista de tecnologias em `app/components/technology-logos.tsx`.

## CI/CD na Vercel

O workflow [`ci-cd.yml`](.github/workflows/ci-cd.yml) executa `npm ci` e `npm run build` em pushes e pull requests. Em um push, o deploy só começa depois que o CI passa. A branch padrão publica em produção; pushes nas outras branches criam deployments de preview. O fluxo usa a Vercel CLI para puxar as configurações, gerar os artefatos e publicar a build pré-gerada.

### Configuração inicial

1. Autentique a Vercel e vincule o projeto localmente:

   ```sh
   npx vercel login
   npx vercel link
   ```

2. No GitHub, abra **Settings → Secrets and variables → Actions** e crie estes repository secrets:

   | Secret | Onde obter |
   | --- | --- |
   | `VERCEL_TOKEN` | Crie um token nas configurações da sua conta Vercel |
   | `VERCEL_ORG_ID` | Valor `orgId` de `.vercel/project.json` |
   | `VERCEL_PROJECT_ID` | Valor `projectId` de `.vercel/project.json` |

3. Configure o projeto Vercel para usar Node.js 20.x, a mesma versão major usada pelo CI.
4. Faça push para o GitHub. Pull requests executam o CI; um push da branch do PR também publica um preview.

Não coloque tokens, IDs ou arquivos `.env` no repositório. A pasta `.vercel` é local e já está no `.gitignore`. Se um segredo já tiver sido commitado, o `.gitignore` não remove seu histórico: revogue-o e gere um novo. Se o projeto também estiver configurado para deploy automático pela integração Git da Vercel, desative um dos caminhos para evitar deployments duplicados.

O CI atualmente valida a build. Este projeto não define scripts separados de teste ou lint no `package.json`.
