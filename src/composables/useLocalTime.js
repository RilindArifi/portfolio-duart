import { onMounted, onUnmounted, ref } from 'vue'

// Duart's own clock, not the visitor's — the footer reads "in Central Europe".
const TIME_ZONE = 'Europe/Berlin'

const formatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: TIME_ZONE,
})

export function useLocalTime() {
  const time = ref(formatter.format(new Date()))
  let timeoutId

  function scheduleNextTick() {
    const now = new Date()
    const msToNextMinute = 60000 - (now.getSeconds() * 1000 + now.getMilliseconds())
    timeoutId = setTimeout(() => {
      time.value = formatter.format(new Date())
      scheduleNextTick()
    }, msToNextMinute)
  }

  onMounted(scheduleNextTick)
  onUnmounted(() => clearTimeout(timeoutId))

  return { time }
}
