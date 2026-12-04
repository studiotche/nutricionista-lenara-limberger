# Nutricionista Lenara Limberger — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Lenara Limberger** (CRN2 11135), nutricionista esportiva e clínica em Esteio/RS, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (mesma estrutura, classes e fontes Newsreader + DM Sans dos sites da Dra. Rejane Gobetti, da Patrícia de Souza e da Bárbara Bilhalva), com a paleta da identidade visual dela: rosa pink `#E0297A` (a cor das roupas dela nas fotos e no Instagram) com berry `#6E1040` sobre fundo claro. O token `--block` define o fundo dos blocos escuros (faixa de diferenciais, Sobre, contato e rodapé).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Lenara Limberger - Esportiva / Clínica e Emagrecimento natural"): endereço, telefone, horários, acessibilidade, formas de pagamento, nota 5,0 (60 avaliações), depoimentos e as fotos.
- Placa da porta do consultório (foto no perfil do Google): "Nutrição de Resultado" e CRN2 11135.
- Instagram [@lenaralimbergernutri](https://www.instagram.com/lenaralimbergernutri/): identidade visual e bio (nutricionista esportiva e clínica, 3ª especialização em funcional integrativa, 13 anos de atuação).

## Imagens que mudam por cliente

São sempre quatro, em `public/assets/images/` (todas tiradas do perfil dela no Google):

| Imagem | Arquivo | Tamanho |
| --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-lenara-limberger.webp` · `hero-mobile-lenara-limberger.webp` | 1920×1000 · 800×850 |
| Sobre a profissional | `sobre-lenara-limberger.webp` | 460×600 (exportada em 920×1200 para telas retina) |
| Clínica (ela no consultório) | `consultorio-lenara-limberger.webp` | 580×380 (exportada em 1160×760) |
| Ela treinando (no lugar do atendimento) | `atendimento-lenara-limberger.webp` | 580×380 (exportada em 1160×760) |

## Pendências antes da publicação definitiva

- Fotos: não há foto de formatura nem da sala do consultório vazia no perfil do Google. As duas fotos acima do mapa são retratos (ela na mesa do consultório e treinando) completados nas laterais com as cores da própria foto.
- Confirmar com a profissional: e-mail de contato (campo `email`, hoje vazio), se atende online e o link do Facebook.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
