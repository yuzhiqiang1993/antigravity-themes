<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — открытый каталог тем сообщества для Antigravity App">
  </picture>
</a>

# Antigravity Themes

Открытый каталог тем сообщества для Antigravity App. Один декларативный пакет `.agtheme` устанавливает светлую и тёмную палитры интерфейса, 18 цветов подсветки синтаксиса, адаптивные SVG-обои и интерактивного маскота над полем ввода без JavaScript в теме.

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [English](README.md) · [日本語](README.ja.md) · [한국어](README.ko.md)<br>
[Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · **Русский**

[**Попробовать Dev Evolution**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run**](https://agy-theme-hub.cloud.run/) · [Установить за 30 секунд](#install) · [Все темы](#theme-gallery) · [Добавить свою тему](#contribute)

</div>

https://github.com/user-attachments/assets/6da5cdd1-61fa-4c66-b19d-dded673cbc84

<p align="center">
  <sub>▲ Обзор <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution v1.0.11</b></a> с комментариями, 1 минута 27 секунд. Шутки за рабочим столом днём и ночью, адаптация фона чата к ширине и контрасту, три стадии потери волос и улетающий парик при ошибке API.</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution (`dev-evolution` v1.0.11)

> Продакт слева меняет требования. Тестировщик справа приносит новые баги. Вы растёте от новичка до профессионала, набираетесь опыта и теряете волосы.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="100%" alt="Рабочий стол Dev Evolution в светлом режиме"/>
      </a><br/>
      <sub><b>Дневная смена.</b> Светлая рабочая область с бумажно-белым фоном. Продакт спрашивает <i>«Макетов в Figma ещё нет, но код уже пишем?»</i>, клянётся, что требования окончательно заморожены, а затем незаметно добавляет экспорт CSV.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.en.svg" width="100%" alt="Ночной рабочий стол Dev Evolution в тёмном режиме"/>
      </a><br/>
      <sub><b>Глубокая ночь.</b> Тёмный серо-синий фон и тёплый свет настольной лампы. Справа тестировщик напоминает о P0 и просит разобраться со случайными вылетами.</sub>
    </td>
  </tr>
</table>

<details>
<summary>Чат с 20 шутками о работе разработчика, адаптивным SVG на CSS и синхронизацией контраста</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.en.svg" width="100%" height="260" alt="Светлый фон чата Dev Evolution"/><br/>
      <sub><b>Светлый чат.</b> По бокам сменяются 20 рабочих реплик, среди них <i>«PR уже влили? Я сейчас собираю билд»</i> и <i>«Назначил тебе 12 задач в Jira. Удачи!»</i>. SVG на чистом CSS подстраивается под свободную ширину на ноутбуке или рядом с широким полем ввода и не перекрывает область чтения.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.en.svg" width="100%" height="260" alt="Тёмный фон чата Dev Evolution"/><br/>
      <sub><b>Тёмный чат.</b> По умолчанию используется мягкая прозрачность <code>opacity 0.7</code>. При включении высокого контраста через Studio она автоматически меняется на <code>1.0</code>. Контраст всех 18 цветов кода проверяется в CI по WCAG AA.</sub>
    </td>
  </tr>
</table>
</details>

Маскот над полем ввода описан декларативно, без JavaScript в теме. Его форма меняется по мере заполнения контекста текущего сеанса.

| Заполнение контекста | Стадия маскота | Реплики и скрытые детали |
| :---: | :--- | :--- |
| `0% – 39%` | **Lv.1 Новичок** с густой шевелюрой и чаем с шариками | Полон оптимизма. *«Говори, я слушаю»* и *«Да я просто гений»* |
| `40% – 69%` | **Lv.2 Опытный разработчик** с тремя волосками и холодным кофе | *«Опять всё на мне»*. Для каждого фонового субагента появляется один мини-клон |
| `70%+` | **Lv.3 Ветеран** в клетчатой рубашке и с термосом | *«Подвинься, я разберусь»*. При ошибке API **парик взлетает в воздух**, а маскот говорит *«…Не двигайся, парик поймаю»* |

В теме уже есть тексты на китайском и американском английском с местными рабочими шутками, включая Jira и PagerDuty в английской версии. Формат поддерживает расширение до 12 локалей BCP 47. На полках главного экрана спрятаны отсылки к проектам, в том числе фиолетовый осьминог Antigravity Studio.

[**Попробовать Dev Evolution вживую →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [Исходный код темы](themes/yuzhiqiang1993/dev-evolution) · [Спецификация маскотов](docs/COMPOSER_PET_SPEC.en.md)

<a name="what-this-registry-provides"></a>

## Что предлагает каталог

- **Декларативные пакеты `.agtheme`.** Темы не содержат JavaScript. При каждом PR CI проверяет наличие светлого и тёмного вариантов, минимальный контраст WCAG AA и безопасность SVG.
- **Адаптивные обои и синхронизация с клиентом.** SVG на чистом CSS подстраивается под экраны ноутбуков и широкие панели. В связке с [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ru.md) синхронизируются ширина диалога, прозрачность с учётом контраста и переключение языка интерфейса.
- **Маскоты без JavaScript и PR с помощью ИИ.** Достаточно спрайт-листа и нескольких строк JSON, чтобы маскот реагировал на события Composer HUD, а каждому субагенту соответствовал один персонаж. Дайте ИИ-помощнику [AGENTS.md](AGENTS.md), чтобы он установил тему или подготовил PR.

<details>
<summary>Записи из клиента с реакциями Octo’s on Break и отдельным персонажем для каждого субагента</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="Пиксельный осьминог реагирует на размышления, инструменты и скорость ответа"/><br/>
      <sub><b>Реакции на ход диалога.</b> Ожидание, появление идеи, вызовы инструментов и быстрый вывод ответа.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="Миниатюрные пиксельные осьминоги сопровождают работающих субагентов"/><br/>
      <sub><b>По персонажу на субагента.</b> Один спрайт-лист и несколько строк JSON, без JavaScript.</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>
<a name="install-in-30-seconds"></a>

## Установка за 30 секунд

### 1. Через Antigravity Studio с поддержкой маскотов

1. Откройте [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ru.md) и перейдите в **Персонализация → Темы → Галерея**. Найдите **Dev Evolution** или другую тему и нажмите **Установить**. Кнопка **Просмотр и правка** позволяет изменить цвета и обои, а затем экспортировать `.agtheme`.
2. Во вкладке **Установленные** нажмите **Применить** и включите **Composer HUD**. Маскот появится над полем ввода. Это рекомендуемый способ установки.

### 2. С помощью ИИ-помощника

Отправьте следующий запрос в Antigravity или другой инструмент разработки с доступом к локальным файлам. По [AGENTS.md](AGENTS.md) он скачает пакет, проверит SHA-256 и установит тему.

```text
Прочитай AGENTS.md в https://github.com/yuzhiqiang1993/antigravity-themes и установи Dev Evolution. Либо сначала порекомендуй тёмную тему.
```

<details>
<summary>3. Ручная установка пакета <code>.agtheme</code></summary>

1. Скачайте `.agtheme` из [галереи](#theme-gallery) или [онлайн-каталога](https://yuzhiqiang1993.github.io/antigravity-themes/). Сверьте `sha256` с [registry.json](registry.json), например командой `shasum -a 256 dev-evolution-*.agtheme`. При несовпадении остановитесь.
2. Распакуйте ZIP в `~/.gemini/config/plugins/<id>/`. Здесь `<id>` — имя файла без `.agtheme`, а `plugin.json` должен находиться непосредственно в этой папке.
3. В Antigravity App выберите тему в **Настройки → Внешний вид → Предустановка**.

</details>

<a name="theme-gallery"></a>

## Галерея тем

Актуальные темы, версии и превью доступны в [галерее основного README](README.md#theme-gallery). В [онлайн-галерее](https://yuzhiqiang1993.github.io/antigravity-themes/) можно отфильтровать темы и попробовать их вживую.

<a name="share-a-theme"></a>
<a name="contribute"></a>

## Добавить свою тему

Создайте Pull Request. CI проверит безопасность и контраст, добавит карточку с предпросмотром обоих режимов, а после принятия тема автоматически появится в каталоге и рейтинге авторов.

- **Поручите работу ИИ-помощнику.** Это рекомендуемый вариант. Отправьте запрос в Antigravity / Claude Code / Codex / Cursor. Он подходит и для новой темы, и для пакета `.agtheme`, экспортированного из Studio.
  ```text
  Прочитай AGENTS.md в https://github.com/yuzhiqiang1993/antigravity-themes. Размести эту тему или экспортированный .agtheme в themes/<my-github-handle>/<theme-slug>/ по правилам репозитория. Добейся успешного выполнения `node scripts/build-registry.mjs --check`, затем сделай fork и открой PR.
  ```
- **Подготовьте PR вручную.** Поместите светлый и тёмный варианты в `themes/<github-handle>/<theme-slug>/`, меняя только собственный каталог. Посмотрите тему через `node scripts/preview-local.mjs`, выполните `node scripts/build-registry.mjs --check` и создайте PR. Подробности в [CONTRIBUTING.en.md](CONTRIBUTING.en.md).
- **Удалите свою тему.** Автор может создать PR с удалением `themes/<github-handle>/<theme-slug>/` и указать **причину удаления**. CI проверит авторство, а сопровождающий проекта проверит заявку перед принятием. См. [порядок удаления темы](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<details>
<summary>Запасной способ через Issue, если недоступны Git и ИИ-помощник</summary>

Заявки через Issue не проходят автоматические проверки и не получают карточку предпросмотра. Обновлять такие темы сложнее. Если создать PR не получается, используйте [форму заявки](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml). Загрузите экспортированный `.agtheme`, переименовав его в `.agtheme.zip`, или приложите ссылку на открытый репозиторий.

</details>

<a name="popular-themes"></a>

## Популярные темы

Текущий рейтинг по установкам и отметкам «Нравится» находится в [основном README](README.md#popular-themes).

<a name="creators"></a>

## Авторы

Актуальный рейтинг авторов, их темы и статистика опубликованы в [разделе авторов основного README](README.md#creators).

<a name="maintainers"></a>

### Сопровождающие проекта

Список сопровождающих также доступен в [разделе авторов](README.md#creators).

<a name="companion-app-antigravity-studio"></a>

## Приложение Antigravity Studio

Локальный настольный инструмент того же автора **[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.ru.md)** работает в macOS, Windows и Linux.

- **Редактор тем и Composer HUD.** Установка и обновление тем одним нажатием, настройка цветов и обоев с предпросмотром, интерактивные маскоты над полем ввода.
- **Пул аккаунтов и BYOK-прокси.** Подключение App / IDE / CLI / VS Code, смена аккаунта при ограничении запросов и более 30 готовых настроек для внешних и локальных моделей.
- **Маршрутизация субагентов и локальная статистика.** Использование более лёгких моделей для субагентов, общая история сеансов, локальный учёт расхода Token и зашифрованная синхронизация настроек.

Интерфейс Studio доступен на 10 языках. В пакеты тем также можно добавить переводы на французский и немецкий языки. Названия и описания тем, обои и реплики маскотов используют переводы, которые действительно входят в пакет. При отсутствии нужного перевода может показываться другой доступный язык.

[Скачать последнюю версию](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [Руководство пользователя](https://yuzhiqiang1993.github.io/antigravity-studio/)

<a name="content-policy--takedown"></a>

## Правила публикации и удаление материалов

- **Бесплатно и с открытым исходным кодом.** **Antigravity Themes** и **Antigravity Studio** бесплатны и имеют открытый исходный код. Авторы бесплатно делятся темами сообщества. Публикация темы не означает одобрения со стороны правообладателей сторонней интеллектуальной собственности или получения их лицензии проектом и его сопровождающими.
- **Оригинальные работы и ответственность за сторонние материалы.** Каталог поддерживает оригинальный дизайн и не поощряет использование чужой интеллектуальной собственности без разрешения. Авторы сами отвечают за законность своих материалов. Для элементов сторонней интеллектуальной собственности нужно получить разрешение или соблюдать лицензию правообладателя. В описании следует явно указать неофициальный характер работы, не создавая впечатления официального партнёрства. Запрещены перепубликация официальных иллюстраций, артов, скриншотов, извлечённых из игр ресурсов, официальных логотипов и товарных знаков, а также NSFW-контент, реклама и скрипты. Темы сообщества с элементами сторонней интеллектуальной собственности не включаются в платные продукты или состав предустановленных тем.
- **Обращения правообладателей.** Если вы считаете, что тема нарушает ваши авторские права или права на товарный знак, отправьте [заявку на удаление](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml). Укажите UID или путь темы и сведения, подтверждающие ваши права. После проверки тема оперативно удаляется вместе с пакетами из `dist/` и кэшем CDN.
- **Удаление темы автором через PR.** Автор может в любой момент создать PR с полным удалением `themes/<github-handle>/<theme-slug>/` и указать **причину удаления**. CI сверит аккаунт GitHub с пространством имён каталога и полем `author.url` в `plugin.json`. Сопровождающий проекта проверит авторство и причину перед принятием PR. См. [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<a name="license"></a>

## Лицензия

[![Лицензия](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

MIT. Подробности в [LICENSE](LICENSE).
