const PROGRESS_ID = 'nprogress'
let timer: ReturnType<typeof setTimeout> | null = null

function getEl() {
  let el = document.getElementById(PROGRESS_ID)
  if (!el) {
    el = document.createElement('div')
    el.id = PROGRESS_ID
    const bar = document.createElement('div')
    bar.className = 'bar'
    el.appendChild(bar)
    document.body.appendChild(el)
  }
  return el
}

function getBar() {
  return getEl().querySelector('.bar') as HTMLElement
}

function trickle() {
  const bar = getBar()
  let width = parseFloat(bar.style.width) || 0
  width += Math.random() * 5 + 2
  if (width > 90) width = 90
  bar.style.width = width + '%'
  timer = setTimeout(trickle, 200)
}

export function start() {
  const el = getEl()
  const bar = getBar()
  el.style.opacity = '1'
  bar.style.transition = 'none'
  bar.style.width = '0%'
  if (timer) clearTimeout(timer)
  timer = setTimeout(trickle, 100)
}

export function done() {
  if (timer) clearTimeout(timer)
  const bar = getBar()
  bar.style.transition = 'width 0.2s'
  bar.style.width = '100%'
  const el = getEl()
  setTimeout(() => {
    el.style.opacity = '0'
    setTimeout(() => {
      bar.style.transition = 'none'
      bar.style.width = '0%'
    }, 300)
  }, 250)
}
