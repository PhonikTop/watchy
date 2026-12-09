# UI kit — Арсенал совета

Внутренние UI-компоненты Planning Poker. Это не отдельная библиотека и не новый слой бизнес-логики. Они используют оригинальные текстуры, гербы, бронзовые рамки, фиолетово-золотую палитру и анимации проекта. Все компоненты импортируются из `src/components/ui/index.ts`.

## Живой каталог

Запустите `npm run dev`, откройте `/ui` (например, `http://localhost:5173/ui`, если Vite использует порт 5173). Каталог не требует игровой сессии. Здесь можно посмотреть тему, интерактивные состояния, обычные карты и адаптивную колоду, таймер, медальоны, форму и модалку. Примеры не изменяют Pinia.

## Состав

| Компонент | Назначение / API |
|---|---|
| `UiPanel` | Бронзовая панель. `as`: `section` (по умолчанию), `aside`, `header`, `article`, `div`. Содержимое — default slot. Отступы и grid задаёт потребитель. |
| `UiButton` | `variant`: `primary`, `secondary` (по умолчанию), `icon`. `type`: `button` (по умолчанию), `submit`, `reset`. `disabled`, native `@click`, default slot. Иконке без текста нужен `aria-label`. |
| `UiIcon` | `name`: `eye`, `cards`, `hourglass`, `gear`, `rune`, `star`, `arrow-left`, `users`. Декоративная SVG-иконка; доступное имя задаётся родительскому контролу. |
| `UiBadge` | `tone`: `neutral`, `success`, `gold`. Текст через slot. Цвет не заменяет текст статуса. |
| `UiCount` | Компактный числовой счётчик, slot. |
| `UiValue` | Плашка оценки/числа, slot. |
| `UiDivider` | Тонкий декоративный разделитель. |
| `UiAvatar` | `src`, `alt` (по умолчанию пустой для декоративного герба). Размер можно задать классом. |
| `UiFieldLabel` | Нативный `label`; передайте `for`, соответствующий `id` контрола. |
| `UiField` | `label`, `id?`, `hint?`, `error?`; слот получает `id`, `describedBy`, `invalid` для связи поля с подсказкой/ошибкой. |
| `UiInput` | `v-model` строки или числа, `type`: `text`, `number`, `email`, `password`, `search`, `tel`, `url`. Нативные атрибуты `required`, `maxlength`, `min`, `max`, `disabled`, `autocomplete`, `aria-*`. Expose: `focus()`, `reportValidity()`, `setCustomValidity(message)`. Для `type="number"` модель должна допускать пустую строку. |
| `UiTextarea` | `v-model` строки, native `rows`, `maxlength`, `required`, `disabled`; те же методы expose, что у `UiInput`. |
| `UiSelect` | `v-model` строки, обычные `<option>` через slot, нативные атрибуты и клавиатурное управление. |
| `UiChoice` | Нативная радиокнопка-панель, `v-model`, `name` группы, строковый `value`, `disabled`; slot для заголовка, иконки и описания. Общий `fieldset` и `legend` задаёт потребитель. |
| `UiCheckbox` | Нативный checkbox, `v-model` boolean, `name?`, `disabled`; slot для подписи. |
| `UiProgress` | `value`, `max` (100), `label`, `tone`: `success` или `magic`. Значение ограничивается диапазоном, доступная роль `progressbar`. |
| `UiDialog` | Нативное модальное окно. `ref.open()`, `ref.close()`, slot получает `close`; `dismiss-on-backdrop` включает закрытие по фону. Передайте `aria-label` или `aria-labelledby`; Escape и удержание фокуса — нативное поведение. |
| `UiPlayingCard` | `value`, `selected`, `glow?`, `label?`, `disabled`; событие `select`. Самостоятельная карта. `fan` — внутренний режим `UiCardDeck`, не задавайте его без геометрии колоды. |
| `UiCardDeck` | `cards: readonly PlayingCardOption<T>[]`, `selected: T \| null`, `label`, `deckId?`; `@select` возвращает значение. Рассчитана на игровую руку из 1–10 уникальных значений, на десктопе ряд, на компактных экранах веер. Навигация стрелками/Home/End. |
| `UiTimer` | `time`, `running?`, `interactive?`, `caption?`, `valueId?`; `@toggle`. Только UI, никакого собственного интервала. |
| `UiMedallion` | `title`, `value` (строка), `caption`, `tone`: `neutral`, `magic`, `gold`; `compactValue?` для дробного счётчика, `label?` для screen reader, `valueId?`. Только визуализация, не считает итог. |

`UiIconSymbols.vue` — внутренний SVG-спрайт, подключён один раз в `App.vue`. `card-hand.ts` — геометрия колоды, отдельно от правил голосования. `primitives.css` — общие визуальные правила, подключаемые через `styles/index.css`, не импортируйте их второй раз.

## Примеры

### Новая панель

```vue
<script setup lang="ts">
import { UiPanel, UiButton, UiBadge, UiIcon } from '../components/ui'
</script>

<template>
  <UiPanel class="p-6 grid gap-4">
    <div class="flex-between gap-3">
      <h2>Новая комната</h2>
      <UiBadge tone="success">Доступна</UiBadge>
    </div>
    <p class="muted">Начните обсуждение задачи.</p>
    <UiButton variant="primary"><UiIcon name="cards" /> Войти</UiButton>
  </UiPanel>
</template>
```

### Поле с валидацией

```vue
<UiField label="Никнейм" hint="До 24 символов" :error="nameError" v-slot="field">
  <UiInput
    :id="field.id"
    v-model="nickname"
    :aria-describedby="field.describedBy"
    :aria-invalid="field.invalid"
    required
    maxlength="24"
  />
</UiField>
```

### Модальное окно

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { UiButton, UiDialog } from '../components/ui'
const dialog = ref<InstanceType<typeof UiDialog> | null>(null)
</script>

<template>
  <UiButton aria-haspopup="dialog" @click="dialog?.open()">Настройки</UiButton>
  <UiDialog ref="dialog" aria-labelledby="dialog-title" dismiss-on-backdrop v-slot="{ close }">
    <div class="grid gap-4">
      <h2 id="dialog-title">Настройки</h2>
      <p>Содержимое окна</p>
      <UiButton @click="close">Закрыть</UiButton>
    </div>
  </UiDialog>
</template>
```

### Карты и таймер

```vue
<UiCardDeck :cards="cards" :selected="selected" label="Оценка" @select="selected = $event" />
<UiTimer :time="time" :running="running" interactive @toggle="toggleTimer" />
<UiMedallion title="Совет" value="3/5" caption="Голоса" tone="magic" compact-value />
```

## Правила расширения

1. `ui/` — визуальные элементы. Никакого Pinia, роутера, API, схем Zod, таймеров и правил оценки внутри UI-компонентов. Страницы передают данные, получают события и решают, что делать.
2. `styles/tokens.css` — единый источник базовой палитры, шрифта, отступов, радиуса, высоты контролов. `styles/animations.css` — общие keyframes. Не добавляйте ещё одну палитру.
3. UnoCSS — для `flex`, `grid`, отступов, размеров и расположения. Сложное декоративное оформление — в Scoped CSS или едином `primitives.css`. Не копируйте большие наборы классов и не создавайте shortcuts для одноразовой композиции.
4. Сохраняйте нативные HTML-контролы и семантику, видимый фокус, достаточные области нажатия, disabled-состояния, доступные имена; учитывайте `prefers-reduced-motion`.
5. Для нового элемента добавьте компонент, экспорт в `index.ts`, короткий пример в `/ui`. Специфическая композиция остаётся в `pages/`, а не превращается в абстрактную библиотеку всего проекта.

## Адаптивность игрового набора

Десктопная колода — ряд. Веер включается до 1024 px и до 1366 px при `hover: none` + `pointer: coarse`. На телефонах до 740 px игровой экран продолжает использовать компактный `PhoneRoundSummary` вместо стола. Эти условия не изменены. Угловая цифра на картах сохраняет исходное положение (`left: 16%`), выбранная карта поднимается над веером.
