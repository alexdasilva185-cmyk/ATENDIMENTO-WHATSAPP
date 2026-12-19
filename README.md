# Alex Contingência — Landing Page Comercial WhatsApp

Landing page mobile-first de alta conversão desenvolvida em **React + TypeScript + Vite + Tailwind CSS**, focada em direcionar tráfego pago com transparência, velocidade e rastreamento completo para o atendimento comercial via WhatsApp.

## Principais recursos

- **Design mobile-first de alta conversão**: visual minimalista em preto (`#080808`), vermelho institucional (`#FF2020`), branco (`#FFFFFF`), cinza secundário (`#A1A1AA`) e CTA verde do WhatsApp (`#25D366`) com tipografia **Poppins**.
- **CTA na primeira dobra**: container compacto centralizado (máx. `480px` no desktop), sem menus de navegação, pop-ups ou redirecionamento automático.
- **Compatível com navegadores internos**: redirecionamento direto via `wa.me` seguro para WebViews do Instagram, Facebook, Safari iOS, Chrome Android e desktop.
- **Status real de atendimento**: exibe disponibilidade baseada no horário comercial real configurado no fuso de Brasília (`America/Sao_Paulo`), sem indicadores falsos.
- **Rastreamento pronto para tráfego pago**:
  - Captura e persiste `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `gclid`, `src` e `sck`.
  - Integração preparada e deduplicada para **Meta Pixel**, **Google Analytics 4 (GA4)** e **UTMify**.
  - Dispara apenas eventos legítimos: `PageView`, `ViewContent` e `WhatsAppClick` (sem eventos falsos de `Purchase` ou `Lead`).
- **Central de configurações única**: altere marca, logotipo, número, mensagem, textos, benefícios, horários, cores, links legais e IDs de rastreamento em `src/config/siteConfig.ts`.

---

## Como personalizar

Edite o arquivo **`src/config/siteConfig.ts`**:

- **WhatsApp**: altere `whatsapp.phoneNumber`, `whatsapp.displayPhone` e `whatsapp.defaultMessage`.
- **Logotipo**: informe uma URL ou caminho em `logo.imageUrl` (ex.: `"/logo.png"`) ou mantenha vazio para usar o monograma vetorial oficial.
- **Textos e benefícios**: edite `content.headline`, `content.subheadline`, `content.companyOverview` e `content.benefits`.
- **Horário comercial real**: ajuste `businessHours.schedule` e `businessHours.scheduleSummary`.
- **Rastreamento**: configure `tracking.metaPixelId`, `tracking.ga4MeasurementId` e `tracking.utmify` (ou via variáveis de ambiente `VITE_*` na Vercel).
- **Política de Privacidade e Termos de Uso**: informe URLs externas em `legal.privacyPolicyUrl` e `legal.termsOfUseUrl`, ou deixe vazio para usar os documentos integrados.

> **Segurança:** nunca insira chaves secretas ou tokens privados no frontend. Apenas IDs públicos de rastreamento devem ser usados nas variáveis `VITE_*`.

---

## Execução local

```bash
# 1. Instalar dependências
npm install

# 2. (Opcional) Copiar variáveis de exemplo
cp .env.example .env

# 3. Iniciar ambiente de desenvolvimento
npm run dev

# 4. Validar tipos e gerar build de produção
npm run lint
npm run build
```

---

## Publicação na Vercel via GitHub

O repositório já inclui `vercel.json` configurado para **Vite**, build padrão e roteamento SPA.

1. Envie o código para o seu repositório no **GitHub**.
2. Acesse [vercel.com](https://vercel.com), clique em **Add New > Project** e importe o repositório.
3. Confirme as configurações de build (detectadas automaticamente pelo `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. (Opcional) Em **Settings > Environment Variables**, adicione as variáveis públicas (`VITE_META_PIXEL_ID`, `VITE_GA4_MEASUREMENT_ID`, `VITE_UTMIFY_PIXEL_ID`, `VITE_WHATSAPP_NUMBER`).
5. Clique em **Deploy**.

---

## Estrutura de pastas

```text
├── public/
│   └── favicon.svg              # Favicon vetorial
├── src/
│   ├── components/
│   │   ├── AvailabilityStatus.tsx
│   │   ├── BenefitsList.tsx
│   │   ├── BrandLogo.tsx
│   │   ├── Footer.tsx
│   │   ├── LegalModal.tsx
│   │   └── WhatsAppCta.tsx
│   ├── config/
│   │   └── siteConfig.ts        # Central única de configurações
│   ├── lib/
│   │   ├── businessHours.ts     # Cálculo real de expediente comercial
│   │   ├── tracking.ts          # Meta Pixel, GA4 e UTMify sem duplicidade
│   │   └── utm.ts               # Captura e persistência de UTMs/IDs
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                   # SEO, Open Graph, Twitter Card e JSON-LD
├── vercel.json                  # Configuração de deploy na Vercel
└── .env.example                 # Exemplo de variáveis públicas
```
