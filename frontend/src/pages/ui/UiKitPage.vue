<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  UiAvatar, UiBadge, UiButton, UiCardDeck, UiCheckbox, UiChoice, UiCount,
  UiDialog, UiDivider, UiField, UiFieldLabel, UiIcon, UiInput, UiPanel,
  UiPlayingCard, UiProgress, UiSelect, UiTextarea, UiValue, UiTimer, UiMedallion,
  type IconName,
} from '../../components/ui'
import { participantAvatars } from '../../data/participantAvatars'
import { voteDeck } from '../../data/voteDeck'
import type { Vote } from '../../domain/round'

const nickname = ref('Raven')
const notes = ref('Подготовить новый раунд оценки')
const duration = ref('120')
const role = ref('voter')
const notifications = ref(true)
const invalidName = ref('')
const selected = ref<Vote | null>('5')
const soloSelected = ref(false)
const progress = ref(3)
const timerRunning = ref(false)
const draftName = ref('')
const draftNotifications = ref(true)
const sampleSelected = ref(true)
const dialog = ref<InstanceType<typeof UiDialog> | null>(null)
const feedback = ref('')
const nameError = computed(() => invalidName.value.trim() ? '' : 'Введите никнейм')

const palette = [
  { name: 'Ink', token: '--ink' }, { name: 'Gold', token: '--gold' },
  { name: 'Dim', token: '--dim' }, { name: 'Edge', token: '--edge' },
  { name: 'Surface', token: '--surface' }, { name: 'Field', token: '--field' },
  { name: 'Magic', token: '--accent' }, { name: 'Success', token: '--success' },
  { name: 'Danger', token: '--danger' },
]
const icons: IconName[] = ['cards', 'eye', 'hourglass', 'gear', 'rune', 'star', 'arrow-left', 'users']
const sections = [
  { id: 'theme', label: 'Тема' }, { id: 'controls', label: 'Кнопки и статусы' },
  { id: 'forms', label: 'Формы' }, { id: 'identity', label: 'Гербы и иконки' },
  { id: 'cards', label: 'Игровые карты' }, { id: 'composition', label: 'Композиция' },
]
const buttonExample = '<UiButton variant="primary" @click="save">Сохранить</UiButton>'
const fieldExample = '<UiField label="Никнейм" v-slot="field">\n  <UiInput v-model="nickname" :id="field.id"\n    :aria-describedby="field.describedBy" :aria-invalid="field.invalid" />\n</UiField>'
const deckExample = '<UiCardDeck :cards="cards" :selected="selected"\n  label="Оценка задачи" @select="selected = $event" />'
const dialogExample = '<UiDialog ref="dialog" aria-labelledby="dialog-title" v-slot="{ close }">\n  <h2 id="dialog-title">Настройки</h2>\n  <UiButton @click="close">Закрыть</UiButton>\n</UiDialog>'
function notify(message: string) { feedback.value = message }
function openDialog() {
  draftName.value = nickname.value
  draftNotifications.value = notifications.value
  dialog.value?.open()
}
function saveDialog() {
  nickname.value = draftName.value
  notifications.value = draftNotifications.value
  notify('Настройки сохранены')
  dialog.value?.close()
}
</script>

<template>
  <main class="catalog">
    <header class="catalog-heading">
      <div>
        <p class="catalog-kicker">Planning Poker · UI kit</p>
        <h1>Арсенал совета</h1>
        <p class="muted catalog-intro">Готовые компоненты, состояния и примеры сборки интерфейсов. Все элементы работают на этой странице без игровой сессии.</p>
      </div>
      <RouterLink class="secondary back-link" to="/">← К комнатам</RouterLink>
    </header>
    <nav class="catalog-nav" aria-label="Разделы UI kit">
      <a v-for="section in sections" :key="section.id" :href="`#${section.id}`">{{ section.label }}</a>
    </nav>

    <UiPanel id="theme" class="showcase" aria-labelledby="theme-heading">
      <div class="showcase-heading">
        <h2 id="theme-heading">Тема и типографика</h2>
        <UiCount>{{ palette.length }}</UiCount>
      </div>
      <p class="muted">Цвета исходного проекта. Единый источник — <code>styles/tokens.css</code>.</p>
      <div class="swatches">
        <div v-for="color in palette" :key="color.token" class="swatch">
          <span class="swatch-color" :style="{ backgroundColor: `var(${color.token})` }" aria-hidden="true"></span>
          <strong>{{ color.name }}</strong><code>{{ color.token }}</code>
        </div>
      </div>
      <UiDivider />
      <div class="type-samples">
        <div><span class="sample-label">H1 · заголовок страницы</span><h1>Зал совета</h1></div>
        <div><span class="sample-label">H2 · заголовок секции</span><h2>Выбор комнаты</h2></div>
        <div><span class="sample-label">H3 · подзаголовок</span><h3>Участники</h3></div>
        <div><span class="sample-label">Body / muted</span><p>Оцените сложность задачи.</p><p class="muted">Вспомогательное описание.</p></div>
      </div>
    </UiPanel>

    <UiPanel id="controls" class="showcase" aria-labelledby="controls-heading">
      <div class="showcase-heading"><h2 id="controls-heading">Кнопки и статусы</h2><UiIcon name="rune" /></div>
      <p class="muted">Нативные кнопки с исходными бронзовыми рамками и магическими эффектами.</p>
      <div class="demo-group">
        <span class="sample-label">UiButton · primary / secondary / icon / disabled</span>
        <div class="demo-row">
          <UiButton variant="primary" @click="notify('Основное действие выполнено')">Подтвердить</UiButton>
          <UiButton @click="notify('Вторичное действие выполнено')">Отмена</UiButton>
          <UiButton variant="icon" aria-label="Открыть настройки" @click="openDialog"><UiIcon name="gear" /></UiButton>
          <UiButton variant="primary" disabled>Недоступно</UiButton>
          <UiButton disabled>Недоступно</UiButton>
          <UiButton variant="icon" aria-label="Недоступные настройки" disabled><UiIcon name="gear" /></UiButton>
        </div>
        <p class="feedback muted" role="status">{{ feedback || 'Нажмите на любую доступную кнопку.' }}</p>
        <pre><code>{{ buttonExample }}</code></pre>
      </div>
      <UiDivider />
      <div class="demo-group">
        <span class="sample-label">UiBadge / UiCount / UiValue</span>
        <div class="demo-row">
          <UiBadge>Ожидание</UiBadge><UiBadge tone="success">Голосование активно</UiBadge><UiBadge tone="gold">Завершено</UiBadge>
          <UiCount>7</UiCount><UiValue>13</UiValue><UiValue>—</UiValue>
        </div>
      </div>
      <div class="demo-group">
        <div class="demo-row"><span class="sample-label">UiProgress · {{ progress }} / 5</span><UiButton @click="progress = (progress + 1) % 6">Изменить</UiButton></div>
        <UiProgress :value="progress" :max="5" label="Зелёный прогресс" />
        <UiProgress :value="progress" :max="5" label="Магический прогресс" tone="magic" />
      </div>
    </UiPanel>

    <UiPanel id="forms" class="showcase" aria-labelledby="forms-heading">
      <div class="showcase-heading"><h2 id="forms-heading">Формы и выбор</h2><UiIcon name="gear" /></div>
      <div class="example-grid">
        <div class="demo-group">
          <UiField label="Никнейм" hint="До 24 символов" v-slot="field">
            <UiInput :id="field.id" v-model="nickname" :aria-describedby="field.describedBy" :aria-invalid="field.invalid" maxlength="24" autocomplete="nickname" />
          </UiField>
          <UiField label="Обязательное поле" :error="nameError" v-slot="field">
            <UiInput :id="field.id" v-model="invalidName" :aria-describedby="field.describedBy" :aria-invalid="field.invalid" required placeholder="Введите имя" />
          </UiField>
          <UiField label="Заблокированное поле" v-slot="field">
            <UiInput :id="field.id" v-model="nickname" disabled />
          </UiField>
          <UiFieldLabel for="kit-notes">Описание задачи</UiFieldLabel>
          <UiTextarea id="kit-notes" v-model="notes" rows="3" />
        </div>
        <div class="demo-group">
          <UiField label="Таймер" v-slot="field">
            <UiSelect :id="field.id" v-model="duration">
              <option value="60">60 секунд</option><option value="120">120 секунд</option><option value="300">300 секунд</option>
            </UiSelect>
          </UiField>
          <fieldset class="demo-group">
            <legend class="field-label">Роль участника</legend>
            <UiChoice v-model="role" name="kit-role" value="voter"><UiIcon name="cards" /><span class="choice-content"><strong>Голосующий</strong><small>Выбирает оценку</small></span></UiChoice>
            <UiChoice v-model="role" name="kit-role" value="observer"><UiIcon name="eye" /><span class="choice-content"><strong>Наблюдатель</strong><small>Следит за ходом игры</small></span></UiChoice>
            <UiChoice v-model="role" name="kit-role" value="locked" disabled><span class="choice-content">Недоступный вариант</span></UiChoice>
          </fieldset>
          <UiCheckbox v-model="notifications">Получать уведомления</UiCheckbox>
          <UiCheckbox v-model="notifications" disabled>Недоступная настройка</UiCheckbox>
        </div>
      </div>
      <pre><code>{{ fieldExample }}</code></pre>
    </UiPanel>

    <UiPanel id="identity" class="showcase" aria-labelledby="identity-heading">
      <div class="showcase-heading"><h2 id="identity-heading">Гербы и иконки</h2><UiIcon name="star" /></div>
      <p class="muted">Готовые графические ресурсы из проекта, без внешней библиотеки иконок.</p>
      <div class="demo-row">
        <UiAvatar v-for="(avatar, index) in participantAvatars" :key="avatar" :src="avatar" :alt="`Герб ${index + 1}`" class="large-avatar" />
      </div>
      <UiDivider />
      <div class="icon-gallery">
        <div v-for="icon in icons" :key="icon" class="icon-sample"><UiIcon :name="icon" /><code>{{ icon }}</code></div>
      </div>
    </UiPanel>

    <UiPanel id="cards" class="showcase" aria-labelledby="cards-heading">
      <div class="showcase-heading"><h2 id="cards-heading">Игровые карты</h2><UiIcon name="cards" /></div>
      <p class="muted">Один компонент колоды: ряд на компьютере, веер на телефонах и планшетах. Выбор и навигация с клавиатуры уже предусмотрены.</p>
      <div class="demo-row solo-cards">
        <div class="solo-card"><UiPlayingCard value="8" :selected="soloSelected" glow="#ffab4d" label="Оценка 8" @select="soloSelected = !soloSelected" /><span class="sample-label">Обычная карта</span></div>
        <div class="solo-card"><UiPlayingCard value="13" :selected="sampleSelected" glow="#ff7955" label="Оценка 13" @select="sampleSelected = !sampleSelected" /><span class="sample-label">Выбранная</span></div>
        <div class="solo-card"><UiPlayingCard value="?" disabled label="Недоступная оценка" /><span class="sample-label">Недоступная</span></div>
      </div>
      <UiDivider />
      <div class="demo-row"><span class="sample-label">UiCardDeck · выбрано: {{ selected ?? '—' }}</span><UiButton :disabled="selected === null" @click="selected = null">Очистить</UiButton></div>
      <UiCardDeck :cards="voteDeck" :selected="selected" label="Пример игровой колоды" @select="selected = $event" />
      <pre><code>{{ deckExample }}</code></pre>
      <UiDivider />
      <p class="sample-label">UiTimer · переключаемый и только чтение</p>
      <div class="demo-row"><UiTimer time="01:42" :running="timerRunning" interactive @toggle="timerRunning = !timerRunning" /><UiTimer time="02:00" /></div>
      <p class="sample-label">UiMedallion · ожидание, активный раунд и результат</p>
      <div class="medallion-gallery">
        <UiMedallion title="Совет" value="—" caption="Ожидание" />
        <UiMedallion title="Совет" :value="`${progress}/5`" caption="Голоса" tone="magic" compact-value />
        <UiMedallion title="Итог" value="8" caption="Медиана" tone="gold" />
      </div>
    </UiPanel>

    <UiPanel id="composition" class="showcase" aria-labelledby="composition-heading">
      <div class="showcase-heading"><h2 id="composition-heading">Композиция и модальное окно</h2><UiIcon name="rune" /></div>
      <p class="muted">Пример интерфейса, собранного из уже готовых примитивов, без создания собственной системы кнопок и полей.</p>
      <UiPanel as="article" class="example-panel">
        <div class="demo-row member-example">
          <UiAvatar :src="participantAvatars[0]" />
          <div class="choice-content"><h3>{{ nickname || 'Участник' }}</h3><small>{{ role === 'observer' ? 'Наблюдатель' : 'Голосующий' }}</small></div>
          <UiBadge tone="success">Голос принят</UiBadge>
        </div>
        <UiDivider />
        <p class="muted">Оценка задачи</p>
        <div class="demo-row"><UiValue>{{ selected ?? '—' }}</UiValue><UiProgress :value="progress" :max="5" label="Голоса" tone="magic" class="example-progress" /></div>
        <UiButton variant="primary" aria-haspopup="dialog" @click="openDialog">Открыть настройки</UiButton>
      </UiPanel>
      <pre><code>{{ dialogExample }}</code></pre>
    </UiPanel>

    <UiDialog ref="dialog" aria-labelledby="kit-dialog-title" dismiss-on-backdrop v-slot="{ close }">
      <div class="demo-group">
        <div class="showcase-heading"><h2 id="kit-dialog-title">Настройки</h2><UiButton variant="icon" aria-label="Закрыть" @click="close">×</UiButton></div>
        <p class="muted">Нативное модальное окно: Escape, фокус внутри, закрытие по фону.</p>
        <UiField label="Название" v-slot="field"><UiInput :id="field.id" v-model="draftName" autofocus /></UiField>
        <UiCheckbox v-model="draftNotifications">Уведомления</UiCheckbox>
        <UiDivider />
        <div class="demo-row"><UiButton @click="close">Отмена</UiButton><UiButton variant="primary" @click="saveDialog">Сохранить</UiButton></div>
      </div>
    </UiDialog>
  </main>
</template>

<style scoped>
.catalog { position: relative; z-index: 1; width: min(1160px, calc(100% - 40px)); margin-inline: auto; padding: 28px 0 48px; display: grid; gap: 20px; }
.catalog-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
.catalog-kicker { color: var(--gold); text-transform: uppercase; letter-spacing: .16em; font-size: .75rem; font-weight: 600; margin-bottom: 5px; }
.catalog-intro { margin-top: 8px; max-width: 65ch; }
.back-link { text-decoration: none; }
.catalog-nav { display: flex; flex-wrap: wrap; gap: 8px; }
.catalog-nav a { color: var(--gold); padding: 9px 12px; min-height: 44px; border: 1px solid var(--edge); background: var(--surface); border-radius: 5px; text-decoration: none; }
.catalog-nav a:hover { border-color: var(--gold); }
.showcase { display: grid; gap: var(--space-4); padding: clamp(16px, 3vw, 26px); scroll-margin-top: 16px; }
.showcase-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; border-bottom: 1px solid #735030; padding-bottom: 10px; }
.showcase-heading > svg { width: 26px; height: 26px; color: var(--gold); }
.showcase-heading h2 { color: var(--gold); }
.swatches { display: grid; grid-template-columns: repeat(auto-fit, minmax(86px, 1fr)); gap: 10px; }
.swatch { min-width: 0; display: grid; gap: 4px; font-size: .8rem; }
.swatch-color { display: block; height: 52px; border: 1px solid #84603d; border-radius: 5px; box-shadow: inset 0 0 0 2px #0003; }
.swatch code, .icon-sample code { font-size: .7rem; color: var(--dim); overflow-wrap: anywhere; }
.type-samples { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 18px; }
.sample-label { color: var(--dim); font-size: .75rem; font-weight: 500; display: block; }
.demo-group { display: grid; gap: 12px; min-width: 0; align-content: start; }
.demo-row { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }
.feedback { min-height: 1.5em; }
.example-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.choice-content { flex: 1; min-width: 0; display: grid; gap: 3px; }
.choice-content strong { font: 500 1.05rem/1.3 var(--serif); color: var(--ink); }
.choice-content small { color: var(--dim); font-size: .75rem; }
.example-grid :deep(.ui-choice > svg) { width: 25px; height: 25px; color: var(--gold); }
.large-avatar { width: 56px; height: 56px; }
.icon-gallery { display: flex; flex-wrap: wrap; gap: 16px; }
.icon-sample { min-width: 70px; display: grid; justify-items: center; gap: 8px; }
.icon-sample svg { width: 32px; height: 32px; color: var(--gold); }
.solo-cards { gap: 16px; align-items: flex-start; }
.solo-card { width: min(100px, 28%); display: grid; gap: 8px; text-align: center; }
.example-panel { display: grid; gap: 12px; width: min(100%, 440px); padding: 18px; }
.example-progress { flex: 1; }
.medallion-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 18px; justify-items: center; padding: 10px 0; }
.medallion-gallery > * { width: min(100%, 240px); }
pre { min-width: 0; margin: 0; padding: 12px; overflow-x: auto; border: 1px solid var(--edge); border-radius: 5px; background: var(--field); color: var(--ink); font: .78rem/1.6 ui-monospace, monospace; }
textarea { resize: vertical; }
@media (max-width: 740px) { .catalog { width: calc(100% - 24px); padding-top: 16px; gap: 14px; } .example-grid { grid-template-columns: 1fr; gap: 18px; } }
</style>
