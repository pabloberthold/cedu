# CEDU

Dashboard interactivo de CEDEARs y Obligaciones Negociables con datos en vivo del mercado argentino.

## Funcionalidades

- **Cotizaciones en vivo** desde data912.com (BYMA) — CEDEARs, ONs, dólar CCL y MEP
- **Gráficos interactivos** con velas ARS y USD usando Lightweight Charts
- **Sidebar** con tres listados: CEDU (favoritos), ONs, CEDEARs más operados
- **Buscador** filtra activos en tiempo real
- **Calculadora** de ratios CEDEAR y tenencia
- **Watchlist** con indicadores de cambio y favoritos
- **Sección Educación** con 23 artículos sobre finanzas e inversión
- **Múltiples temas** visuales (oscuro, claro, intermedio)
- **Disclaimer legal** informativo (1 vez por día)

## Dashboard

[**https://pabloberthold.github.io/cedu/**](https://pabloberthold.github.io/cedu/)

### Páginas

| Ruta | Descripción |
|---|---|
| `/` o `/index.html` | Dashboard principal |
| `/educacion.html` | Biblioteca de artículos educativos |

### Datasets locales

| Archivo | Contenido |
|---|---|
| `cedears.json` | Catálogo de CEDEARs |
| `obligaciones.json` | Catálogo de ONs |
| `top30.json` | Top 30 CEDEARs más operados (BYMA) |
| `options.json` | Configuración y metadatos de artículos |

## Stack

- HTML + CSS + JavaScript vanilla (sin frameworks)
- Tailwind CSS (CDN)
- Lightweight Charts (TradingView)
- Lucide icons
- data912.com API para datos de BYMA
- DolarAPI para tipos de cambio

## Disclaimer

Toda la información es exclusivamente educativa. No constituye asesoramiento financiero. Consulte con un agente de bolsa matriculado antes de invertir.
