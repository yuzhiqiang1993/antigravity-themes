<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — catálogo de temas de código aberto para Antigravity App">
  </picture>
</a>

# Antigravity Themes

Catálogo de temas da comunidade para Antigravity App, com código aberto. Um pacote declarativo `.agtheme` instala paletas claras e escuras, 18 cores de sintaxe, fundos SVG responsivos e mascotes interativos no campo de mensagem, sem JavaScript.

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [English](README.md) · [日本語](README.ja.md) · [한국어](README.ko.md)<br>
[Español](README.es.md) · **Português (Brasil)** · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Русский](README.ru.md)

[**Experimente Dev Evolution ao vivo**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run**](https://agy-theme-hub.cloud.run/) · [Instale em 30 segundos](#install) · [Galeria de temas](#theme-gallery) · [Contribua](#contribute)

</div>

https://github.com/user-attachments/assets/6da5cdd1-61fa-4c66-b19d-dded673cbc84

<p align="center">
  <sub>▲ Demonstração narrada de 1 min 27 s do <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution v1.0.11</b></a>, com conversas de escritório de dia e à noite, redimensionamento fluido da conversa, sincronização de contraste, três estágios de perda de cabelo e a peruca voando quando ocorre um erro</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution (`dev-evolution` v1.0.11)

> À esquerda, o PM muda os requisitos. À direita, o QA abre bugs. Do júnior ao sênior, você ganha experiência e perde cabelo.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="100%" alt="Mesa de trabalho do Dev Evolution no modo claro"/>
      </a><br/>
      <sub><b>Expediente diurno</b>. Área de trabalho branca como papel, inspirada em IDEA / Android Studio. O PM começa com <i>“Ainda não tem Figma, mas já dá para programar?”</i>, jura que o escopo está 100% fechado e logo pede exportação em CSV.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.en.svg" width="100%" alt="Mesa de trabalho noturna do Dev Evolution no modo escuro"/>
      </a><br/>
      <sub><b>Madrugada</b>. Fundo escuro com luz quente de luminária enquanto o QA aparece à direita com alertas P0 e falhas intermitentes.</sub>
    </td>
  </tr>
</table>

<details>
<summary>Veja a conversa com 20 provocações de escritório, escala fluida em CSS e contraste sincronizado</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.en.svg" width="100%" height="260" alt="Fundo de conversa do Dev Evolution no modo claro"/><br/>
      <sub><b>Conversa clara</b>. As laterais alternam 20 provocações, como <i>“Já mesclou o PR? Vou gerar o build agora.”</i> e <i>“Te passei 12 tarefas no Jira. Divirta-se!”</i>. O SVG usa apenas CSS para se ajustar à largura disponível, inclusive em notebooks e com campos de mensagem largos, sem encobrir a área de leitura.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.en.svg" width="100%" height="260" alt="Fundo de conversa do Dev Evolution no modo escuro"/><br/>
      <sub><b>Conversa escura</b>. Usa <code>opacity 0.7</code> por padrão e passa automaticamente para <code>1.0</code> quando o contraste reforçado está ativo no cliente, com a ajuda do Studio. A CI verifica o contraste WCAG AA das 18 cores de código.</sub>
    </td>
  </tr>
</table>
</details>

O mascote acima do campo de mensagem funciona sem JavaScript e evolui conforme a ocupação do contexto da sessão.

| Ocupação do contexto | Estágio do mascote | Falas e surpresas |
| :---: | :--- | :--- |
| `0% – 39%` | **Nível 1 — Júnior** com cabelo cheio e bubble tea | Otimismo de quem está começando — *“Pode falar, estou ouvindo”* / *“Eu sou um gênio mesmo”* |
| `40% – 69%` | **Nível 2 — Pleno** com três fios de cabelo e café gelado | *“Sobrou para mim de novo”*. Cria um miniclone para cada subagente em execução |
| `70%+` | **Nível 3 — Sênior** com camisa xadrez e garrafa térmica | *“Sai da frente, deixa comigo”*. Um erro de API **faz a peruca voar**, acompanhado de *“…Pera aí, segura minha peruca”* |

O tema traz textos em chinês e inglês dos Estados Unidos, com humor de escritório adaptado a cada idioma e referências como Jira e PagerDuty na versão inglesa. A estrutura aceita extensão para 12 localidades BCP 47. As prateleiras da tela inicial também escondem referências ao projeto, incluindo o pequeno polvo roxo do Antigravity Studio.

[**Experimente Dev Evolution ao vivo →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [Veja o código do tema](themes/yuzhiqiang1993/dev-evolution) · [Especificação dos mascotes Composer](docs/COMPOSER_PET_SPEC.en.md)

<a name="what-this-registry-provides"></a>

## O que este catálogo oferece

- **Pacotes declarativos `.agtheme`**. Os temas não contêm JavaScript. A CI exige variantes claras e escuras, contraste mínimo WCAG AA e sanitização rigorosa de SVG em cada PR.
- **Fundos fluidos e sincronização com o cliente**. Fundos SVG em CSS se ajustam à largura de notebooks e painéis amplos. A integração com [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.pt-BR.md) sincroniza a largura da conversa, a opacidade conforme o contraste e a troca de idioma.
- **Mascotes sem JavaScript e PRs com ajuda de IA**. Uma sprite sheet e algumas linhas de JSON criam reações ao vivo no Composer HUD e uma equipe visual com um mascote por subagente. Peça a um assistente de programação para seguir [AGENTS.md](AGENTS.md), instalar o tema ou abrir um PR. Os temas são publicados automaticamente após a mesclagem.

<details>
<summary>Mais gravações no cliente com Octo’s on Break, reações ao vivo e um mascote por subagente</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="Polvo em pixel art reagindo ao raciocínio, às ferramentas e à saída em streaming"/><br/>
      <sub><b>Reage ao ritmo de cada rodada</b>. Raciocínio, ideia, ferramentas e saída em alta velocidade</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="Equipe de minipolvos em pixel art acompanhando os subagentes ativos"/><br/>
      <sub><b>Um mascote por subagente</b>. Uma sprite sheet e algumas linhas de JSON, sem JavaScript</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>
<a name="install-in-30-seconds"></a>

## Instale em 30 segundos

<a name="1-with-antigravity-studio-recommended-unlocks-composer-sprites"></a>

### 1. Com Antigravity Studio, recomendado para ativar os mascotes

1. Abra [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.pt-BR.md) e acesse **Personalizar → Temas → Galeria**. Escolha **Dev Evolution** ou outro pacote e clique em **Instalar**. Você também pode usar **Visualizar e editar** para ajustar cores e fundos e exportar `.agtheme`.
2. Em **Instalados**, clique em **Aplicar agora** e ative o **Composer HUD** para exibir o mascote interativo acima do campo de mensagem.

<a name="2-let-an-ai-agent-install-it"></a>

### 2. Peça a um assistente de IA para instalar

Envie a instrução abaixo ao Antigravity ou a um assistente de programação com acesso aos arquivos locais. Ele seguirá [AGENTS.md](AGENTS.md), verificará o SHA-256 e instalará o tema.

```text
Leia o AGENTS.md em https://github.com/yuzhiqiang1993/antigravity-themes e instale o Dev Evolution para mim, ou recomende primeiro um tema escuro confortável para os olhos.
```

<details>
<summary>3. Instalação manual de <code>.agtheme</code></summary>

1. Baixe um `.agtheme` na [galeria](#theme-gallery) ou na [galeria interativa](https://yuzhiqiang1993.github.io/antigravity-themes/) e confira o `sha256` em [registry.json](registry.json), por exemplo com `shasum -a 256 dev-evolution-*.agtheme`. Pare se o resumo não corresponder.
2. Extraia o ZIP em `~/.gemini/config/plugins/<id>/`. O `<id>` é o nome do arquivo sem `.agtheme`, com `plugin.json` diretamente nessa pasta.
3. No Antigravity App, selecione o tema em **Configurações → Aparência → Predefinição**.

</details>

<a name="theme-gallery"></a>

## Galeria de temas

Veja as prévias e os pacotes atuais na [galeria do README principal](README.md#theme-gallery). Na [galeria interativa on-line](https://yuzhiqiang1993.github.io/antigravity-themes/), você pode explorar, filtrar e experimentar os temas ao vivo.

<a name="share-a-theme"></a>
<a name="contribute"></a>

## Contribua

Abra um Pull Request. A CI verifica segurança e contraste WCAG, publica uma prévia dos modos lado a lado e atualiza o catálogo automaticamente após a mesclagem. A contribuição também passa a contar na classificação de criadores.

- **Peça a um assistente de IA, opção recomendada**. Envie o texto abaixo ao Antigravity / Claude Code / Codex / Cursor. Serve tanto para criar um tema do zero quanto para enviar um `.agtheme` exportado pelo Studio.
  ```text
  Leia o AGENTS.md em https://github.com/yuzhiqiang1993/antigravity-themes, organize este tema ou meu .agtheme exportado em themes/<my-github-handle>/<theme-slug>/, confirme que `node scripts/build-registry.mjs --check` passa, faça um fork e abra um PR.
  ```
- **Abra o PR manualmente**. Coloque as variantes clara e escura em `themes/<github-handle>/<theme-slug>/`, alterando apenas seu próprio diretório. Faça a prévia com `node scripts/preview-local.mjs`, valide com `node scripts/build-registry.mjs --check` e abra um PR. Veja [CONTRIBUTING.en.md](CONTRIBUTING.en.md).
- **Remova seu próprio tema**. O autor original pode abrir um PR que exclua `themes/<github-handle>/<theme-slug>/` e informe o **motivo da remoção**. A CI verifica a autoria e um mantenedor revisa o pedido antes de mesclar. Veja o [processo de remoção por PR](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<details>
<summary>Envio por Issue para quem não consegue usar Git ou um assistente de IA</summary>

O envio por Issue não executa as verificações automáticas da CI nem gera cartões de prévia, e dificulta atualizações posteriores. Se não puder abrir um PR, use o [formulário alternativo](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml) para enviar um `.agtheme` renomeado para `.agtheme.zip` ou indicar um repositório público.

</details>

<a name="popular-themes"></a>

## Temas populares

Consulte os números e a classificação atualizados na [lista de temas populares](README.md#popular-themes) do README principal.

<a name="creators"></a>

## Criadores

Veja as contribuições, as instalações, as curtidas e a pontuação atualizadas na [classificação de criadores](README.md#creators) do README principal.

<a name="maintainers"></a>

### Mantenedores

Os mantenedores também estão identificados na [seção de criadores](README.md#creators) do README principal.

<a name="companion-app-antigravity-studio"></a>

## Aplicativo complementar Antigravity Studio

O **[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.pt-BR.md)** é um aplicativo local de desktop do mesmo autor, disponível para macOS / Windows / Linux.

- **Oficina de temas e Composer HUD**. Instale e atualize temas com um clique, edite paletas e fundos visualmente, exporte pacotes e use mascotes interativos e indicadores de velocidade acima do campo de mensagem.
- **Grupo de contas e proxy BYOK**. Conecte App / IDE / CLI / VS Code automaticamente, alterne entre contas ao atingir limites e use mais de 30 predefinições de modelos externos ou locais.
- **Roteamento de subagentes e estatísticas locais**. Envie subagentes para modelos mais leves, consulte o histórico entre clientes, acompanhe o consumo local de tokens e sincronize configurações criptografadas.

O Studio tem interface em 10 idiomas. Os pacotes de temas também aceitam recursos em francês e alemão. Os nomes e as descrições dos temas, os fundos e as falas dos mascotes usam as traduções incluídas em cada pacote. Quando faltar uma tradução, esse conteúdo pode aparecer em outro idioma.

[Baixe a versão mais recente](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [Guia de uso em chinês](https://yuzhiqiang1993.github.io/antigravity-studio/)

<a name="content-policy--takedown"></a>

## Política de conteúdo e remoção

- **Gratuito e de código aberto**. **Antigravity Themes** e **Antigravity Studio** são gratuitos e de código aberto. Os temas da comunidade são compartilhados gratuitamente por seus criadores e não representam endosso nem autorização de titulares de propriedade intelectual de terceiros.
- **Obras originais e responsabilidade por conteúdo de terceiros**. O catálogo incentiva criações originais e não incentiva nem endossa o uso não autorizado de propriedade intelectual de terceiros. Cada colaborador é responsável pela legalidade do material enviado. Se o tema usar elementos protegidos de terceiros, o autor deve obter a permissão necessária ou cumprir os termos de licença do titular e apresentá-lo claramente como uma homenagem não oficial, sem sugerir vínculo ou autorização oficial. É proibido redistribuir ilustrações oficiais, capturas de tela, arquivos extraídos de jogos, logotipos ou marcas oficiais, além de conteúdo NSFW, anúncios ou scripts. Temas da comunidade com propriedade intelectual de terceiros nunca serão incluídos em produtos pagos ou na instalação padrão.
- **Notificação e remoção**. Se você for titular de direitos e considerar que um tema viola esses direitos, abra um [pedido de remoção](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml) com o UID ou caminho do tema e as informações que comprovem a titularidade. Pedidos confirmados resultam na remoção rápida do tema, dos pacotes em `dist/` e dos caches de CDN.
- **Remoção pelo autor via PR**. O autor pode solicitar a remoção a qualquer momento com um PR que exclua `themes/<github-handle>/<theme-slug>/` e apresente o **motivo da remoção**. A CI compara a identidade do GitHub com o namespace do diretório e `author.url` em `plugin.json`. Um mantenedor confirma a identidade e o motivo antes de mesclar. Veja [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<a name="license"></a>

## Licença

[![Licença](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

MIT. Veja [LICENSE](LICENSE).
