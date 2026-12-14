# Pixel & Voxel

![Estado](https://img.shields.io/badge/Estado-En%20Producci%C3%B3n-10B981?style=for-the-badge)

![Next.js](https://img.shields.io/badge/Next.js-14.2.21-0F172A?style=for-the-badge&logo=next.js&logoColor=white)

![React](https://img.shields.io/badge/React-18.3.1-0284C7?style=for-the-badge&logo=react&logoColor=white)

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.17-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)

![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

![Licencia](https://img.shields.io/badge/Licencia-Privado-334155?style=for-the-badge)

> Plataforma web y catálogo digital interactivo para **Pixel & Voxel**, taller especializado en personalización de productos físicos mediante sublimación, grabado y corte láser, impresión 3D en filamento PLA, corte de vinil y papelería creativa en Salamanca, Guanajuato, con flujo de cotización directa vía WhatsApp.

## Tabla de Contenidos

- [Contexto del Problema](#contexto-del-problema)
- [Solución Técnica Implementada](#solución-técnica-implementada)
- [Arquitectura del Sistema](#arquitectura-del-sistema)
  - [Justificación de Decisiones Técnicas](#justificación-de-decisiones-técnicas)
- [Lógica Core de Filtrado y Cotización](#lógica-core-de-filtrado-y-cotización)
- [Stack Tecnológico](#stack-tecnológico)
- [Características Principales](#características-principales)
- [Galería Visual y Flujo de Pantallas](#galería-visual-y-flujo-de-pantallas)
- [Instalación y Configuración Local](#instalación-y-configuración-local)
- [Autor y Contacto](#autor-y-contacto)
- [Licencia](#licencia)

## Contexto del Problema

1. **Dispersión de servicios y técnicas de fabricación:** Los clientes interesados en productos personalizados suelen desconocer qué técnica (sublimación, grabado láser, impresión 3D o corte de vinil) se adapta mejor al material o acabado que buscan.
2. **Fricción en el proceso de cotización inicial:** Las solicitudes por mensajería sin contexto previo obligan a intercambiar múltiples mensajes para definir el producto base, la cantidad estimada y el detalle de personalización.
3. **Ausencia de evidencia visual real del taller:** Sin un catálogo organizado con fotografías reales de trabajos terminados y precios base de referencia en MXN, resulta difícil transmitir la calidad de los acabados y reducir la incertidumbre antes de encargar una pieza.
4. **Falta de transparencia en las etapas de producción:** Los compradores de artículos personalizados requieren claridad sobre el flujo de aprobación (muestra digital previa, fabricación y entrega) antes de confirmar un pedido.

## Solución Técnica Implementada

Se desarrolló una aplicación web en **Next.js 14 (App Router)** con **TypeScript** y **Tailwind CSS** que centraliza el catálogo digital de **Pixel & Voxel** en una interfaz modular, responsiva y orientada a la conversión directa por mensajería instantánea:

- **Exhibición multimedia en tiempo real:** Un carrusel hero a pantalla completa (`Hero.tsx`) presenta las cinco líneas principales de fabricación con rotación automática y controles manuales, acompañado de un buscador instantáneo y botones de filtrado rápido.
- **Filtrado unificado sobre catálogo de servicios:** El estado de búsqueda gestionado en `HomePage` (`src/app/page.tsx`) se propaga de forma reactiva hacia `CategoryGrid.tsx` para filtrar las seis categorías del taller sin recargas ni latencia de red.
- **Constructor interactivo de cotizaciones:** El módulo `PopularProducts.tsx` incorpora un modal de cotización rápida donde el usuario elige rangos de cantidad (`1`, `5`, `10`, `25`, `50+`) e ingresa especificaciones del diseño, compilando un mensaje estructurado que abre WhatsApp mediante `getWhatsAppUrl` (`src/lib/whatsapp.ts`).
- **Despliegue ligero sin dependencias de servidor:** La arquitectura está configurada para compilar y publicarse en **Netlify** con Node.js 20 (`netlify.toml`), sirviendo activos estáticos optimizados con `next/image` desde `public/images/taller/`.

## Arquitectura del Sistema

```mermaid
flowchart TD
    U["Usuario (Navegador Desktop / Mobile)"] --> L["RootLayout (src/app/layout.tsx)"]
    L --> P["HomePage - Estado searchQuery (src/app/page.tsx)"]

    subgraph UI["Capa de Presentación (src/components)"]
        H["Header (Navegación fija y menú móvil)"]
        HR["Hero (Carrusel 5 slides, buscador y filtros rápidos)"]
        CG["CategoryGrid (6 categorías filtrables en vivo)"]
        PP["PopularProducts (4 productos base y Modal de Cotización)"]
        PR["Process (Flujo de producción en 4 pasos)"]
        CB["CtaBanner (Proyectos especiales a medida)"]
        FT["Footer (Contacto, horarios y redes)"]
        WF["WhatsAppFloat (Acceso rápido persistente)"]
    end

    P --> H
    P --> HR
    P --> CG
    P --> PP
    P --> PR
    P --> CB
    P --> FT
    P --> WF

    HR -- "onSearch(query)" --> P
    P -- "filterQuery" --> CG

    subgraph Assets["Activos Estáticos"]
        IMG["Fotografías del taller (public/images/taller/*.jpg)"]
    end

    IMG --> HR
    IMG --> CG
    IMG --> PP
    IMG --> CB

    subgraph Lib["Capa de Utilidades (src/lib)"]
        WA["getWhatsAppUrl(message, phone) (src/lib/whatsapp.ts)"]
    end

    CG --> WA
    PP --> WA
    CB --> WA
    H --> WA
    FT --> WA
    WF --> WA

    WA -- "https://wa.me/524641985100?text=..." --> EXT["WhatsApp Deep Link API (Externo)"]
```

### Justificación de Decisiones Técnicas

- **Next.js App Router con estado centralizado en cliente (`HomePage`):** Al tratarse de un catálogo de consulta inmediata sin base de datos ni autenticación, elevar el estado `searchQuery` en `src/app/page.tsx` permite comunicar `Hero` y `CategoryGrid` directamente mediante props, evitando la complejidad innecesaria de gestores de estado globales.
- **Optimización automática de imágenes (`next/image`):** Todas las fotografías reales del taller almacenadas en `public/images/taller/` se renderizan con el componente `Image` de Next.js, utilizando `fill`, `sizes` responsivos y `priority` en la primera diapositiva del carrusel para optimizar la carga inicial (LCP).
- **Sistema de diseño personalizado en Tailwind CSS (`tailwind.config.ts`):** Se definió una paleta semántica bajo el espacio de nombres `brand` (`navy`, `muted`, `surface`, `soft`, `card`, `dark`, `accent`, `whatsapp`) junto con sombras atenuadas (`soft`, `card`, `bento`, `glow`) y la fuente tipográfica `Inter` cargada mediante `next/font/google`.
- **Centralización del canal de contacto (`src/lib/whatsapp.ts`):** Las constantes telefónicas (`WHATSAPP_MAIN`, `WHATSAPP_SECONDARY`) y la función `getWhatsAppUrl` encapsulan la generación de enlaces profundos codificados con `encodeURIComponent`, garantizando consistencia en todos los puntos de conversión de la página.
- **Catálogo estático tipado en TypeScript:** Las interfaces `SlideItem`, `CategoryItem` y `Product` aseguran integridad de tipos en tiempo de compilación (`strict: true` en `tsconfig.json`) y facilitan el mantenimiento de textos, precios y mensajes prellenados sin requerir infraestructura de backend.

## Lógica Core de Filtrado y Cotización

La aplicación implementa dos mecanismos principales de interacción en el lado del cliente:

1. **Rotación cíclica y sincronización de filtros (`Hero.tsx` y `CategoryGrid.tsx`):**
   - El carrusel mantiene el índice activo mediante aritmética modular sobre la longitud del arreglo de diapositivas (`(prev + 1) % slides.length` y `(prev - 1 + slides.length) % slides.length`) con un intervalo automático de `6000 ms`.
   - Cualquier entrada en el campo de búsqueda o selección de un filtro rápido actualiza `searchQuery` y dispara un desplazamiento suave (`scrollIntoView({ behavior: "smooth" })`) hacia `#catalogo` cuando se selecciona una etiqueta rápida.
   - `CategoryGrid` ejecuta un filtrado insensible a mayúsculas y minúsculas evaluando coincidencia parcial (`includes`) tanto en `title` como en `subtitle`.

2. **Construcción parametrizada de mensajes de cotización (`PopularProducts.tsx` y `src/lib/whatsapp.ts`):**
   - Al seleccionar un producto destacado, el modal captura tres parámetros: objeto `selectedProduct` (nombre, precio base y unidad), `quantity` (valores predefinidos `"1"`, `"5"`, `"10"`, `"25"`, `"50+"`) y `customNote` (texto opcional del cliente).
   - La función `handleSendCustomQuote` ensambla el cuerpo del mensaje y lo transfiere a `getWhatsAppUrl`, que aplica `encodeURIComponent(message)` para generar una URL segura hacia `https://wa.me/524641985100?text=...`.

## Stack Tecnológico

### Frontend

| Tecnología | Versión | Propósito / Rol |
| :--- | :--- | :--- |
| Next.js | `^14.2.21` | Framework React con App Router, optimización de imágenes y fuentes |
| React | `^18.3.1` | Construcción de interfaz declarativa basada en componentes cliente |
| React DOM | `^18.3.1` | Renderizado del árbol de componentes en el navegador |
| TypeScript | `^5` | Tipado estático estricto para componentes, props y catálogos |
| Tailwind CSS | `^3.4.17` | Estilizado utilitario con paleta personalizada `brand` y diseño responsivo |
| Lucide React | `^0.469.0` | Iconografía vectorial ligera para navegación, proceso y controles UI |
| Inter (`next/font/google`) | Integrada | Fuente tipográfica principal con carga optimizada mediante variable CSS |

### Infraestructura, Build y Calidad de Código

| Tecnología | Versión | Propósito / Rol |
| :--- | :--- | :--- |
| Node.js | `20` | Entorno de ejecución definido en `netlify.toml` para compilación |
| Netlify | Plataforma | Alojamiento y pipeline de build (`npm run build`, salida `.next`) |
| PostCSS | `^8.4.49` | Procesamiento de directivas y capas CSS para Tailwind |
| Autoprefixer | `^10.4.20` | Inyección automática de prefijos de compatibilidad entre navegadores |
| ESLint / `eslint-config-next` | `^8` / `14.2.21` | Análisis estático y reglas de calidad para Next.js y React |

> **Nota de arquitectura:** El proyecto funciona íntegramente como una aplicación frontend estática/cliente sin base de datos ni endpoints REST propios; la comunicación comercial se delega directamente a la API de enlaces profundos de WhatsApp (`wa.me`).

## Características Principales

- **Barra de navegación adaptativa:** Encabezado fijo (`Header.tsx`) con transición de transparencia a fondo translúcido tras superar `30 px` de desplazamiento vertical y menú desplegable para dispositivos móviles.
- **Carrusel Hero interactivo:** Presentación automática de cinco especialidades del taller con controles laterales, indicadores inferiores, buscador en tiempo real y cinco filtros rápidos por técnica o producto.
- **Catálogo de categorías con fotografías reales:** Seis tarjetas de servicio en cuadrícula responsiva con insignias por técnica (`Sublimación Full Color`, `Corte y Grabado Láser`, `Filamento 3D`, `Madera & Piel`, `Textil & Vinil`, `Eventos & Recuerdos`) y cotización directa en un clic.
- **Sección de productos populares y modal de cotización:** Cuatro artículos destacados con precio base desde `$50 MXN` hasta `$120 MXN` y modal interactivo para especificar volumen aproximado y detalles personalizados.
- **Flujo de trabajo transparente en cuatro etapas:** Explicación paso a paso desde la idea inicial y la muestra digital previa hasta la fabricación en taller y entrega en Salamanca, Guanajuato.
- **Banner para proyectos a medida y botón flotante persistente:** Múltiples puntos de acceso a WhatsApp distribuidos estratégicamente para maximizar la conversión sin interrumpir la lectura.

## Galería Visual y Flujo de Pantallas

1. **Vista Principal y Carrusel Hero (`#inicio`)**
   Pantalla inicial a altura completa con navegación fija, carrusel fotográfico rotativo, barra de búsqueda en vivo y botones de filtrado rápido.
   ![Vista Principal y Carrusel Hero](./docs/screenshots/01-hero-carrusel.png)

2. **Catálogo de Servicios y Filtrado Dinámico (`#catalogo`)**
   Cuadrícula responsiva con las seis categorías de fabricación del taller, insignias de técnica y filtrado instantáneo vinculado al buscador del Hero.
   ![Catálogo de Servicios y Filtrado Dinámico](./docs/screenshots/02-catalogo-servicios.png)

3. **Artículos Más Pedidos (`#destacados`)**
   Tarjetas de productos destacados con precios de referencia en MXN y disparador de cotización individual.
   ![Artículos Más Pedidos](./docs/screenshots/03-productos-populares.png)

4. **Modal de Cotización Rápida**
   Ventana modal interactiva que permite elegir la cantidad estimada (`1`, `5`, `10`, `25`, `50+`) y redactar notas de personalización antes de enviar el mensaje prellenado a WhatsApp.
   ![Modal de Cotización Rápida](./docs/screenshots/04-modal-cotizacion-rapida.png)

5. **Proceso de Trabajo y Banner de Proyectos Especiales (`#proceso`)**
   Sección de cuatro pasos que detalla la muestra digital previa y la fabricación, seguida del banner de atención para pedidos corporativos o maquetas a medida.
   ![Proceso de Trabajo y Banner de Proyectos Especiales](./docs/screenshots/05-proceso-y-cta.png)

6. **Pie de Página, Menú Móvil y Botón Flotante (`#contacto`)**
   Información de ubicación en Salamanca, Guanajuato, líneas telefónicas, horario de atención, navegación móvil y acceso flotante persistente a WhatsApp.
   ![Pie de Página y Vista Móvil](./docs/screenshots/06-footer-y-responsive.png)

## Instalación y Configuración Local

### Prerrequisitos

- **Node.js** `20.x` (recomendado según `netlify.toml`, compatible con Next.js 14)
- **npm** `10.x` o superior (incluido con Node.js)
- **Git** para clonar el repositorio

### Pasos de Instalación y Ejecución

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/Eladio1234/Pixel-Voxel-P.git
   cd PixelVoxel
   ```

2. **Instalar las dependencias:**

   ```bash
   npm install
   ```

3. **Variables de entorno:**

   La aplicación **no requiere variables de entorno** en un archivo `.env` para su ejecución local ni en producción, ya que los números de contacto (`WHATSAPP_MAIN` y `WHATSAPP_SECONDARY`) y los catálogos se gestionan de forma tipada en `src/lib/whatsapp.ts` y `src/components/`. Si en el futuro se integran servicios externos o analítica, se recomienda definirlos en `.env.local` tomando como plantilla un `.env.example`:

   ```env
   # Ejemplo opcional para futuras integraciones cliente en Next.js
   # NEXT_PUBLIC_WHATSAPP_MAIN=524641985100
   ```

4. **Iniciar el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

   La aplicación quedará disponible en `http://localhost:3000`.

5. **Validar lint y compilar para producción:**

   ```bash
   npm run lint
   npm run build
   npm run start
   ```

### Configuración de Despliegue (Netlify)

El repositorio incluye `netlify.toml` preconfigurado para despliegue continuo:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "20"
```

## Autor y Contacto

- **Luis Eladio Zárate Gómez**
- *Full Stack Developer*
- GitHub: [@Eladio1234](https://github.com/Eladio1234)
- LinkedIn: [Luis Eladio Zárate Gómez](https://www.linkedin.com/in/luis-eladio-zarate-gomez-621424405/)
- Portafolio: [Proyectos y Soluciones de Software](https://portafolio-eladio.onrender.com)

## Licencia

Este proyecto está configurado como repositorio privado (`"private": true` en `package.json`) y no cuenta con un archivo `LICENSE` de distribución abierta. Todos los derechos sobre el código fuente, diseño e identidad visual de **Pixel & Voxel** quedan reservados para su autor y propietario.
