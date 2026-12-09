import { computed, type Ref } from 'vue'
import { useIntervalFn } from '@vueuse/core'

export function useCountdown(
  seconds: Readonly<Ref<number>>,
  onTick: () => void,
) {
  // VueUse disposes the interval when the owning Pinia scope is disposed.
  const { isActive: running, pause: stop, resume: start } = useIntervalFn(onTick, 1000, {
    immediate: false,
  })

  const time = computed(() => {
    const minutes = Math.floor(seconds.value / 60)
    const remainder = seconds.value % 60
    return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
  })

  function toggle() {
    if (running.value) stop()
    else start()
  }

  return { running, time, stop, toggle }
}
