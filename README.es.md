<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes, registro comunitario de temas de código abierto para Antigravity App">
  </picture>
</a>

# Antigravity Themes

Registro comunitario de temas de código abierto para Antigravity App. Un paquete declarativo `.agtheme` instala las paletas clara y oscura, 18 colores de sintaxis, fondos SVG adaptables y mascotas interactivas de Composer sin JavaScript.

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [English](README.md) · [日本語](README.ja.md) · [한국어](README.ko.md)<br>
**Español** · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Русский](README.ru.md)

[**Probar Dev Evolution**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run**](https://agy-theme-hub.cloud.run/) · [Instalar en 30 s](#install) · [Galería de temas](#theme-gallery) · [Contribuir](#contribute)

</div>

https://github.com/user-attachments/assets/6da5cdd1-61fa-4c66-b19d-dded673cbc84

<p align="center">
  <sub>▲ Recorrido narrado de 1 min 27 s con <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution v1.0.11</b></a>. Muestra las bromas del escritorio de día y de noche, el chat adaptable con contraste sincronizado, las tres etapas de evolución capilar y la peluca que sale volando cuando falla una solicitud.</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution (`dev-evolution` v1.0.11)

> A la izquierda, Producto cambia los requisitos. A la derecha, QA abre incidencias. De principiante a experto, ganas experiencia y pierdes pelo.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="100%" alt="Escritorio diurno de Dev Evolution en modo claro"/>
      </a><br/>
      <sub><b>Turno de día</b>. Espacio de trabajo blanco como el papel. Producto empieza con <i>«Todavía no está Figma, pero puedes ir programando»</i>, jura que el alcance está cerrado al 100% y enseguida pide exportar CSV.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.en.svg" width="100%" alt="Escritorio nocturno de Dev Evolution en modo oscuro"/>
      </a><br/>
      <sub><b>Turno de noche</b>. Fondo pizarra oscuro y luz cálida de escritorio. A la derecha, QA trae alertas P0 y cierres inesperados que solo ocurren a veces.</sub>
    </td>
  </tr>
</table>

<details>
<summary>Vista del chat con 20 bromas de oficina, escalado adaptable en CSS y contraste sincronizado</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.en.svg" width="100%" height="260" alt="Fondo del chat de Dev Evolution en modo claro"/><br/>
      <sub><b>Chat claro</b>. Veinte bromas se alternan a ambos lados, como <i>«¿Ya fusionaste el PR? Voy a compilar»</i> o <i>«Te asigné 12 tareas en Jira. ¡Que te diviertas!»</i>. El SVG se adapta al espacio disponible con CSS y deja libre el área de lectura y el cuadro de entrada, tanto en un portátil como en una ventana ancha.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.en.svg" width="100%" height="260" alt="Fondo del chat de Dev Evolution en modo oscuro"/><br/>
      <sub><b>Chat oscuro</b>. Usa <code>opacity 0.7</code> de forma predeterminada. Al activar el alto contraste, Studio lo ajusta a <code>1.0</code> para mantener la legibilidad. CI verifica el contraste WCAG AA de las 18 categorías de sintaxis.</sub>
    </td>
  </tr>
</table>
</details>

La mascota del borde superior del cuadro de entrada funciona sin JavaScript en el tema y evoluciona según la ocupación del contexto de la sesión.

| Ocupación del contexto | Etapa de la mascota | Frases e interacciones |
| :---: | :--- | :--- |
| `0% – 39%` | **Nivel 1 · Principiante** con toda la melena y un té de burbujas | Optimismo de novato con *«Dime, te escucho»* y *«Soy un genio, literalmente»* |
| `40% – 69%` | **Nivel 2 · Intermedio** con tres pelos y un café helado | *«Otra vez me toca salvarlo todo»*. Aparece una miniversión por cada subagente que trabaja en segundo plano |
| `70%+` | **Nivel 3 · Veterano** con camisa de cuadros y termo | *«Déjame, de esto me encargo yo»*. **La peluca sale volando si falla la API**, acompañada de *«…Un momento, que me coloco la peluca»* |

El paquete incluye textos en chino y en inglés de Estados Unidos, adaptados a sus respectivos entornos de trabajo. Puede ampliarse a los 12 idiomas admitidos mediante etiquetas BCP 47. Los estantes del escritorio de Inicio también esconden guiños al proyecto, como el pequeño pulpo morado de Antigravity Studio.

[**Probar Dev Evolution en vivo →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [Ver código del tema](themes/yuzhiqiang1993/dev-evolution) · [Especificación de mascotas de Composer](docs/COMPOSER_PET_SPEC.en.md)

<a name="what-this-registry-provides"></a>

## Qué ofrece este registro

- **Paquetes `.agtheme` declarativos**. Los temas no contienen JavaScript. Cada PR debe incluir variantes clara y oscura, cumplir los mínimos de contraste WCAG AA y superar la validación estricta de seguridad de SVG en CI.
- **Fondos adaptables y sincronización con el cliente**. Los fondos SVG se ajustan mediante CSS al espacio disponible en portátiles y paneles anchos. Con [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.es.md) sincronizan el ancho de la conversación, la opacidad según el contraste y la selección de idioma.
- **Mascotas declarativas y contribuciones con IA**. Una hoja de sprites y unas líneas de JSON permiten reaccionar a los estados de Composer HUD y crear una mascota por subagente. Pide a tu asistente de programación que siga [AGENTS.md](AGENTS.md) para instalar un tema o preparar un PR.

<details>
<summary>Más grabaciones del cliente con las reacciones de Octo’s on Break y su equipo de subagentes</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="Pulpo de píxeles que reacciona al razonamiento, las herramientas y la generación de respuestas"/><br/>
      <sub><b>Reacciona al ritmo de cada turno</b>. Piensa, tiene una idea, usa herramientas y acelera con la generación de la respuesta.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="Equipo de pequeños pulpos de píxeles que representa a los subagentes activos"/><br/>
      <sub><b>Un acompañante por subagente</b>. Una hoja de sprites y unas líneas de JSON, sin JavaScript.</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>

## Instalar en 30 segundos

<a name="1-with-antigravity-studio-recommended-unlocks-composer-sprites"></a>

### 1. Con Antigravity Studio, recomendado para activar las mascotas

1. Abre [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.es.md) y entra en **Personalizar → Temas → Galería**. Elige **Dev Evolution** u otro paquete y pulsa **Instalar**. Con **Vista previa y edición** también puedes modificar los colores y fondos antes de exportar un `.agtheme`.
2. En **Instalados**, pulsa **Aplicar ahora** y activa **Composer HUD** para mostrar la mascota interactiva sobre el cuadro del prompt.

<a name="2-let-an-ai-agent-install-it"></a>

### 2. Pide a un asistente de IA que lo instale

Envía este texto a Antigravity o a otro asistente de programación con acceso a archivos locales. Seguirá [AGENTS.md](AGENTS.md) para descargar el paquete, verificar SHA-256 e instalarlo.

```text
Lee AGENTS.md en https://github.com/yuzhiqiang1993/antigravity-themes e instala Dev Evolution, o recomiéndame primero un tema oscuro.
```

<details>
<summary>3. Instalación manual de <code>.agtheme</code></summary>

1. Descarga un `.agtheme` desde la [galería](#theme-gallery) o la [galería interactiva](https://yuzhiqiang1993.github.io/antigravity-themes/). Comprueba su `sha256` con el de [registry.json](registry.json), por ejemplo con `shasum -a 256 dev-evolution-*.agtheme`. Detente si no coincide.
2. Extrae el ZIP en `~/.gemini/config/plugins/<id>/`. `<id>` es el nombre del archivo sin `.agtheme`, y `plugin.json` debe quedar directamente dentro de esa carpeta.
3. Selecciona el tema en Antigravity App desde **Ajustes → Apariencia → Preajuste**.

</details>

<a name="theme-gallery"></a>

## Galería de temas

Consulta la [galería actualizada del registro](README.md#theme-gallery) o explora la [galería interactiva en línea](https://yuzhiqiang1993.github.io/antigravity-themes/) para buscar, filtrar y probar los temas disponibles.

<a name="share-a-theme"></a>
<a name="contribute"></a>

## Contribuir

Envía un Pull Request. CI comprueba la seguridad y el contraste WCAG, publica una vista previa de ambos modos y distribuye el tema automáticamente al fusionar el PR. Las contribuciones también cuentan para la clasificación de creadores.

- **Con ayuda de un asistente de IA, recomendado**. Envía este texto a Antigravity / Claude Code / Codex / Cursor. Sirve para diseñar un tema desde cero o preparar un `.agtheme` exportado desde Studio.
  ```text
  Lee AGENTS.md en https://github.com/yuzhiqiang1993/antigravity-themes, organiza este tema o mi .agtheme exportado en themes/<my-github-handle>/<theme-slug>/, comprueba que pase `node scripts/build-registry.mjs --check` y después crea un fork y abre un PR.
  ```
- **PR manual**. Añade las variantes clara y oscura en `themes/<github-handle>/<theme-slug>/` y modifica solo tu directorio. Previsualiza con `node scripts/preview-local.mjs`, valida con `node scripts/build-registry.mjs --check` y abre un PR. La guía completa está en [CONTRIBUTING.en.md](CONTRIBUTING.en.md).
- **Retirar tu propio tema**. El autor puede eliminar `themes/<github-handle>/<theme-slug>/` mediante un PR que indique el **motivo de eliminación**. CI verifica la autoría y un mantenedor revisa la solicitud antes de fusionarla. Consulta [cómo retirar un tema](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<details>
<summary>Envío mediante una incidencia si no puedes usar Git ni un asistente de IA</summary>

El envío por incidencia no activa las comprobaciones automáticas ni las vistas previas de CI y dificulta las actualizaciones posteriores. Si no puedes abrir un PR, usa el [formulario de envío alternativo](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) para adjuntar el `.agtheme`, renombrado como `.agtheme.zip`, o enlazar un repositorio público.

</details>

<a name="popular-themes"></a>

## Temas populares

Consulta los [temas populares y sus estadísticas actualizadas](README.md#popular-themes) para ver las instalaciones y los Me gusta más recientes.

<a name="creators"></a>

## Creadores

La [clasificación actualizada de creadores](README.md#creators) reúne sus temas, instalaciones, Me gusta y puntuaciones.

<a name="maintainers"></a>

### Mantenedores

El listado de quienes mantienen el registro se encuentra en la [sección de creadores del README principal](README.md#creators).

<a name="companion-app-antigravity-studio"></a>

## Aplicación complementaria Antigravity Studio

**[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.es.md)** es la aplicación de escritorio local del mismo autor, disponible para macOS / Windows / Linux.

- **Taller de temas y Composer HUD**. Instala y actualiza temas con un clic, edita colores y fondos en tiempo real, exporta tus cambios y muestra mascotas interactivas sobre el cuadro del prompt.
- **Grupo de cuentas y proxy BYOK**. Conecta App / IDE / CLI / VS Code, cambia de cuenta ante límites de solicitudes y admite más de 30 preajustes de modelos externos o locales con tu propia API Key.
- **Subagentes y estadísticas locales**. Asigna modelos más ligeros a los subagentes, consulta sesiones entre clientes, calcula el consumo de Token localmente y sincroniza la configuración cifrada.

Studio ofrece 10 idiomas de interfaz. Los paquetes de temas también admiten recursos en francés y alemán. Los nombres, descripciones, fondos y frases de las mascotas se muestran según las traducciones que incluya cada paquete. Cuando falta la del idioma elegido, puede mostrarse una versión de respaldo.

[Descargar la última versión](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [Guía de uso](https://yuzhiqiang1993.github.io/antigravity-studio/)

<a name="content-policy--takedown"></a>

## Política de contenido y retirada

- **Gratis y de código abierto**. Antigravity Themes y Antigravity Studio son gratuitos y de código abierto. Cada creador comparte sus temas sin costo. Su publicación no implica el respaldo ni la autorización de los titulares de propiedad intelectual de terceros.
- **Obras originales y responsabilidad por derechos de terceros**. Se fomenta el diseño original. Este registro no promueve ni respalda el uso no autorizado de propiedad intelectual ajena. Cada colaborador es responsable de la legalidad de sus aportaciones. Si un tema incluye elementos de terceros, debe contar con el permiso correspondiente o cumplir sus condiciones de licencia y presentarse claramente como un homenaje no oficial, sin insinuar una afiliación o autorización oficial. Se prohíbe redistribuir ilustraciones oficiales, capturas o recursos extraídos de juegos, usar logos o marcas oficiales sin autorización, y publicar contenido NSFW, anuncios o scripts. Los temas comunitarios que incluyan elementos de terceros no formarán parte de productos de pago ni de instalaciones predeterminadas.
- **Notificación y retirada**. Si eres titular de derechos y consideras que un tema los infringe, presenta una [solicitud de retirada](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml) con el UID o la ruta del tema y los datos que acrediten tu titularidad. Tras verificar la solicitud, se retirarán el tema, sus paquetes de `dist/` y las copias de la caché CDN lo antes posible.
- **Retirada por el autor mediante PR**. Puedes retirar tu tema en cualquier momento con un PR que elimine `themes/<github-handle>/<theme-slug>/` e indique el **motivo de eliminación**. CI comprueba la cuenta de GitHub frente al espacio de nombres y el campo `author.url` de `plugin.json`. Un mantenedor revisa la identidad y el motivo antes de fusionar el PR. Consulta [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<a name="license"></a>

## Licencia

[![Licencia](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

MIT. Consulta [LICENSE](LICENSE).
