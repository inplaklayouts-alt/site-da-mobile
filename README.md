# Site Mobile Expositores

Site da **Mobile Expositores — Do projeto à realidade**: projeto 3D e fabricação de expositores e mobiliário para supermercados e lojas (hortifrúti, padaria, adega, balcões, guarda-volumes e displays de marca). Estático (HTML, CSS e JavaScript puros, sem dependências), no mesmo modelo dos sites da Inplak e da Provarejo.

> **No ar:** https://inplaklayouts-alt.github.io/site-da-mobile/ (GitHub Pages, publicado a cada envio para `main`). No computador: `npm run dev` e abra `http://localhost:8090` (ou a porta configurada em `PORT`).

---

## O que tem no site

- **22 páginas:** home, 4 serviços, portfólio com 32 projetos e filtros por setor, 4 histórias "do projeto à realidade", **configurador 3D**, sobre, contato, perguntas frequentes, blog com 3 artigos, política de privacidade, página de obrigado e 404.
- **Configurador 3D "Monte seu expositor"** (no lugar do simulador e do planejador): o visitante escolhe o móvel (gôndola de parede, banca central, expositor escalonado ou balcão), as medidas, o padrão do MDF, a cor da estrutura, o tampo e o LED. O móvel aparece em 3D, gira com o mouse ou o dedo, abre em vista explodida e gera uma **lista de peças estimada** (peças, medidas, chapas de MDF, metros de LED e bases niveladoras), que vai pelo WhatsApp ou para o formulário. Arquivos: [`src/templates/configurator.mjs`](src/templates/configurator.mjs), [`src/assets/js/configurador.js`](src/assets/js/configurador.js) e as opções em [`src/content/configurator.mjs`](src/content/configurator.mjs).
- **Animações próprias, todas com tema de projeto 3D e marcenaria** (nenhuma repete as da Inplak ou da Provarejo):
  - **Motor 3D em CSS:** os móveis são montados com caixas em 3D (sem bibliotecas), com madeira, metalon, inox, granito, vidro e LED. Arrastar gira; o botão "Vista explodida" separa as peças e mostra a legenda numerada.
  - **Abertura:** o módulo central de hortifrúti (o mesmo do sistema modular da Rede Market) aparece só com as arestas, como no SketchUp; as peças voam para o lugar, ganham madeira e inox, e a logo aparece. Só na primeira página da visita; um toque pula.
  - **Topo da home:** o mesmo módulo, girando devagar, entra montando peça por peça, com vista explodida e legenda das peças.
  - **Entre páginas:** duas **portas de armário** em madeira, com puxador e LED, se fecham sobre a página e se abrem na seguinte.
  - **Caderno:** as pranchas do projeto (vista explodida → perspectiva com cotas → render → loja) ficam empilhadas em 3D e viram uma a uma com a rolagem (home) ou por clique (histórias).
  - **Imagens:** "renderizam" em blocos, como um render em andamento, com o contador "Render 0% → 100%".
  - **Títulos:** as palavras se levantam como tábuas.
  - **Plano de corte:** uma fresa CNC recorta as peças de um módulo de gôndola numa chapa de MDF de 2750 × 1840 mm, com o aproveitamento da chapa, enquanto as etapas do processo acendem ao lado.
  - **Detalhes:** a borda do cabeçalho é uma fita de borda de madeira que avança com a rolagem; cartões de projeto inclinam em 3D e mostram os eixos vermelho/verde/azul do SketchUp; o mostruário de materiais gira as amostras.
  - Quem ativa "reduzir movimento" no aparelho vê o site sem animações.
- **Identidade:** cores do cartão de visita em tons foscos: marrom (`#4a3428`), caramelo do "EXPOSITORES" (`#dfae7e`) e verde da folha (`#3fa34d`), mais um **marrom claro "argila"** (`#c8916d`, com os tons `#ddb294`, `#f2e3d6` e `#fbf5ef`) com linhas finas horizontais, como um laminado. A argila aparece na faixa de materiais, no cartão "Mande a planta", na faixa final, nas portas de transição, nos ícones, etiquetas e filetes; a versão clarinha fica no fundo dos projetos e do configurador. Os fundos são lisos: o veio de madeira (gerado em código) fica só nos móveis 3D e nas amostras. Fontes Outfit e Figtree.
- **Formulário de orçamento** com tipo de móvel, quantidade, prazo e anexos, consentimento LGPD e anti-spam. Envia pelo e-mail ou pelo WhatsApp do cliente enquanto não houver servidor; com o Apps Script ou com PHP, envia com anexos.
- **SEO:** título, descrição e imagem de compartilhamento em todas as páginas, dados estruturados (LocalBusiness, Service, FAQPage, BreadcrumbList, BlogPosting), sitemap e favicon com a folha do logo.

---

## De onde vieram as imagens

Tudo foi **copiado** de `\\192.168.0.40\projetos\PROJETOS` (a pasta do servidor só foi lida, nada foi alterado lá). As cópias ficam em `_originais/fotos/` e as versões do site em `media/fotos/`.

| Origem | O que virou no site |
| --- | --- |
| Cadernos técnicos em PDF (perspectiva isométrica, cotas e vista explodida) | As 32 imagens do portfólio (`p-...`) e as vistas explodidas (`story-explodida`) |
| Descrição do carimbo de cada caderno | As especificações de cada projeto (MDF, inox, granito, LED, bases niveladoras) em [`projects.mjs`](src/content/projects.mjs) |
| `Apresentação.pdf` do mobiliário da Rede Market (Itaguaí) | Renders do módulo central, do expositor escalonado, da estrutura superior e da loja (`render-...`) |
| Fotos da conclusão da obra do Merisa | O expositor de pães pronto na fábrica e entregue na loja (`real-...`) |
| Arquivos `CORTE CNC` (DWG) e revisões R00, R01... dos projetos | Textos sobre corte CNC e revisões numeradas (sem números inventados) |

Projetos usados: Alvorada Supermercados (Barueri/SP), Rede Market (Itaguaí/RJ), Gualtieri Mercado, Produtor Supermercado, Hidromomo e St Marche. O logo (`media/marca/logo-mobile.png`) e a folha dos ícones vêm da imagem enviada (`_originais/logo-mobile-original.webp`); o cartão de visita de referência está em `_originais/`.

Os cadernos têm o cabeçalho e o carimbo de projeto; os recortes do site mostram só a área do desenho.

---

## Pendências

1. **Dados da empresa** em [`src/content/site.mjs`](src/content/site.mjs): endereço, razão social e CNPJ (marcados com `PREENCHER`; não aparecem enquanto vazios). O LinkedIn aparece no cartão, mas falta o endereço exato da página.
2. **Conferência dos textos:** as histórias e legendas foram escritas a partir dos cadernos e das fotos. Vale confirmar com a equipe se pode citar os clientes pelo nome e se algum detalhe mudou na produção.
3. **Fotos de móveis prontos:** hoje só o expositor do Merisa tem foto real da fábrica e da entrega. Fotos de outros móveis montados nas lojas deixam as histórias ainda melhores (é só trocar ou acrescentar em `_originais/fotos/`).
4. **Números da empresa** (`stats` em `site.mjs`): vazios, a faixa de números fica escondida.
5. **Política de privacidade:** revisão pelo jurídico ou contador.
6. **Formulário completo:** ativar o Apps Script ([passo a passo](apps-script/LEIA-ME.md)) ou hospedar com PHP.
7. **Domínio próprio:** o site está no GitHub Pages; para usar `www.mobileexpositores.com.br`, apontar o domínio e configurar em *Settings → Pages*, ou usar a hospedagem com PHP.

---

## No computador

Requer **Node.js 18+**. Para gerar as versões AVIF/WebP das fotos, **Python 3 com Pillow** (`pip install pillow`); sem ele, o site usa as próprias fotos JPG de `media/fotos/`.

```bash
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run build` | gera o site para o GitHub Pages |
| `npm run build:hostinger` | gera para hospedagem com PHP (inclui `api/` e `.htaccess`) |
| `npm run images` | gera as versões otimizadas das fotos |
| `npm test` | testa o servidor do formulário (Apps Script) |

## Estrutura

```
_originais/        Logo, cartão de referência e fotos/recortes originais
media/             Logo, ícones, imagem de compartilhamento e fotos do site
src/content/       Conteúdo editável (empresa, serviços, projetos, histórias, FAQ, blog, configurador)
src/templates/     Estrutura das páginas
src/assets/        CSS, JavaScript (main.js com o motor 3D e configurador.js)
src/static/        .htaccess, formulário PHP e arquivos copiados como estão
apps-script/       Servidor do formulário no Google Apps Script + passo a passo
scripts/           build, fotos, testes e servidor local
```
