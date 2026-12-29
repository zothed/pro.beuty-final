import './style.css'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null

const services = [
  { name: 'Стрижка', text: 'Женская и мужская стрижка, уходовая программа', price: 'от 2 000 ₽', duration: '60–90 мин', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85' },
  { name: 'Окрашивание', text: 'Тон в тон, сложное окрашивание и блонд', price: 'от 4 500 ₽', duration: '120–240 мин', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85' },
  { name: 'Массаж', text: 'Расслабляющий и коррекционный уход для тела', price: 'от 3 000 ₽', duration: '60–90 мин', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=85' },
  { name: 'Маникюр', text: 'Аппаратный маникюр, покрытие и нейл-дизайн', price: 'от 1 800 ₽', duration: '60–120 мин', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85' },
  { name: 'Педикюр', text: 'Комплексный уход и стильное покрытие', price: 'от 2 200 ₽', duration: '60–120 мин', image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85' },
  { name: 'Макияж', text: 'Дневной, вечерний и свадебный макияж', price: 'от 2 800 ₽', duration: '60–120 мин', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85' },
  { name: 'Депиляция', text: 'Гладкость и бережный уход для чувствительной кожи', price: 'от 700 ₽', duration: '20–60 мин', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85' }
]

const priceGroups = [
  {
    title: 'Волосы',
    items: [
      { name: 'Женская стрижка', detail: 'Мытьё, форма и укладка', price: 'от 2 800 ₽', service: 'Стрижка' },
      { name: 'Мужская стрижка', detail: 'Стрижка и укладка', price: 'от 2 000 ₽', service: 'Стрижка' },
      { name: 'Укладка', detail: 'Образ на каждый день или событие', price: 'от 1 800 ₽', service: 'Стрижка' },
      { name: 'Окрашивание в один тон', detail: 'Стоимость зависит от длины волос', price: 'от 4 500 ₽', service: 'Окрашивание' },
      { name: 'Сложное окрашивание', detail: 'Техника и план согласуются с мастером', price: 'от 8 500 ₽', service: 'Окрашивание' }
    ]
  },
  {
    title: 'Массаж',
    items: [
      { name: 'Расслабляющий массаж', detail: '60 минут', price: 'от 3 000 ₽', service: 'Массаж' },
      { name: 'Массаж всего тела', detail: '90 минут', price: 'от 4 500 ₽', service: 'Массаж' }
    ]
  },
  {
    title: 'Маникюр и педикюр',
    items: [
      { name: 'Маникюр без покрытия', detail: 'Аппаратная или комбинированная техника', price: 'от 1 800 ₽', service: 'Маникюр' },
      { name: 'Маникюр с покрытием', detail: 'Снятие и укрепление обсуждаются отдельно', price: 'от 2 500 ₽', service: 'Маникюр' },
      { name: 'Педикюр', detail: 'Комплексный уход', price: 'от 2 200 ₽', service: 'Педикюр' },
      { name: 'Педикюр с покрытием', detail: 'Уход и стойкое покрытие', price: 'от 3 200 ₽', service: 'Педикюр' }
    ]
  },
  {
    title: 'Макияж',
    items: [
      { name: 'Дневной макияж', detail: 'Естественный образ', price: 'от 2 800 ₽', service: 'Макияж' },
      { name: 'Вечерний макияж', detail: 'Образ для особого события', price: 'от 4 000 ₽', service: 'Макияж' },
      { name: 'Свадебный макияж', detail: 'Образ и предварительная консультация', price: 'от 6 500 ₽', service: 'Макияж' }
    ]
  },
  {
    title: 'Депиляция',
    items: [
      { name: 'Одна зона', detail: 'Точная стоимость зависит от выбранной зоны', price: 'от 700 ₽', service: 'Депиляция' },
      { name: 'Комплекс зон', detail: 'Подбор процедуры с мастером', price: 'от 2 500 ₽', service: 'Депиляция' }
    ]
  }
]

const app = document.querySelector('#app')

app.innerHTML = `
  <aside class="sidebar" id="sidebar">
    <a class="brand" href="#top" aria-label="Про Бьюти на главную">
      <span class="brand-mark">пб</span>
      <span class="brand-name">про.бьюти</span>
    </a>
    <nav class="nav" aria-label="Основная навигация">
      <a class="nav-link active" href="#top">Главная</a>
      <a class="nav-link" href="#services">Услуги</a>
      <a class="nav-link" href="#prices">Прайс-лист</a>
      <a class="nav-link" href="#studio">Студия</a>
      <a class="nav-link" href="#masters">Мастера</a>
      <a class="nav-link" href="#contacts">Контакты</a>
    </nav>
    <button class="theme-toggle" id="themeToggle" type="button" aria-pressed="false">
      <span class="theme-symbol" aria-hidden="true">☾</span>
      <span class="theme-label">Тёмная тема</span>
      <span class="theme-switch" aria-hidden="true"><i></i></span>
    </button>
    <button class="side-booking" id="openBooking">Записаться <b>↗</b></button>
    <button class="account-button" id="openAccount">
      <span class="account-avatar">К</span>
      <span><small>Личный кабинет</small><b>Войти</b></span>
    </button>
  </aside>
  <button class="menu-toggle" id="menuToggle" aria-label="Открыть меню" aria-expanded="false">
    <span></span><span></span>
  </button>
  <main>
    <section class="hero" id="top">
      <div class="hero-copy reveal">
        <p class="eyebrow">Салон красоты и wellness</p>
        <h1>Красота,<br><em>которая чувствуется</em></h1>
        <p class="hero-lead">Пространство спокойствия и безупречного ухода. Мы создаем образ, в котором вам комфортно быть собой.</p>
        <div class="hero-actions">
          <button class="primary-button" id="heroBooking">Записаться <span>→</span></button>
          <a class="text-link" href="#prices">Смотреть прайс <span>↓</span></a>
        </div>
        <div class="hero-assurances">
          <span><b>✳</b> Внимание к деталям</span>
          <span><b>✳</b> Мастера своего дела</span>
        </div>
      </div>
      <div class="hero-image reveal">
        <div class="image-orbit"><span>beauty<br>&amp; care</span></div>
        <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1100&q=88" alt="Женщина в студии красоты" fetchpriority="high">
        <div class="hero-caption"><span>Москва</span><span>Ежедневно 10:00—21:00</span></div>
      </div>
    </section>

    <section class="promise-strip" aria-label="Преимущества студии">
      <div><strong>01</strong><span>Спокойный ритм<br>без спешки</span></div>
      <div><strong>02</strong><span>Персональный<br>подбор ухода</span></div>
      <div><strong>03</strong><span>Красота начинается<br>с заботы о себе</span></div>
    </section>

    <section class="services-section" id="services">
      <header class="section-header reveal">
        <div>
          <p class="eyebrow">Наши услуги</p>
          <h2>Полный ритуал<br><em>вашей красоты</em></h2>
        </div>
        <p>От точной стрижки до расслабляющего ухода — бережные процедуры и внимание к деталям.</p>
      </header>
      <div class="service-list" id="serviceList">
        ${services.map((service, index) => `
          <article class="service-card reveal" style="--delay:${index * 60}ms">
            <button class="service-image" data-service="${service.name}" aria-label="Записаться на ${service.name}">
              <img src="${service.image}" alt="${service.name}" loading="lazy" width="900" height="650">
              <span class="service-arrow">↗</span>
            </button>
            <div class="service-info">
              <h3>${service.name}</h3>
              <p>${service.text}</p>
              <div class="service-meta"><strong>${service.price}</strong><span>${service.duration}</span></div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="prices-section" id="prices">
      <header class="section-header reveal">
        <div>
          <p class="eyebrow">Прозрачно и заранее</p>
          <h2>Прайс-лист</h2>
        </div>
        <p>Указана стартовая стоимость. Точная цена зависит от объёма работы и согласуется с мастером до начала процедуры.</p>
      </header>
      <div class="price-groups">
        ${priceGroups.map((group, index) => `
          <article class="price-group reveal" style="--delay:${index * 50}ms">
            <h3>${group.title}</h3>
            <div class="price-rows">
              ${group.items.map(item => `
                <div class="price-row">
                  <div class="price-description"><strong>${item.name}</strong><span>${item.detail}</span></div>
                  <strong class="price-value">${item.price}</strong>
                  <button class="price-booking" type="button" data-service="${item.service}" aria-label="Записаться: ${item.name}">↗</button>
                </div>
              `).join('')}
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="studio-section" id="studio">
      <div class="studio-photo reveal">
        <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1100&q=85" alt="Интерьер студии красоты" loading="lazy">
      </div>
      <div class="studio-copy reveal">
        <p class="eyebrow">О студии</p>
        <h2>Пространство,<br><em>где хочется остаться</em></h2>
        <p>Мы создали тихую гавань в центре города. Здесь нет спешки — только спокойная атмосфера, профессиональный уход и мастера, которые слышат вас.</p>
        <div class="studio-stats">
          <div><strong>7</strong><span>направлений<br>красоты</span></div>
          <div><strong>12+</strong><span>лет опыта<br>мастеров</span></div>
          <div><strong>98%</strong><span>довольных<br>клиентов</span></div>
        </div>
      </div>
    </section>

    <section class="masters-section" id="masters">
      <header class="section-header reveal">
        <div><p class="eyebrow">Команда</p><h2>Мастера, которым<br><em>можно доверять</em></h2></div>
        <button class="outline-button" id="mastersBooking">Записаться к мастеру <span>→</span></button>
      </header>
      <div class="masters-grid">
        <article class="master-card reveal"><img src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=85" alt="Мастер Анна" loading="lazy"><div><h3>Анна Соколова</h3><p>Колорист · топ-мастер</p></div></article>
        <article class="master-card reveal"><img src="https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=800&q=85" alt="Мастер Мария" loading="lazy"><div><h3>Мария Левина</h3><p>Нейл-мастер</p></div></article>
        <article class="master-card reveal"><img src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=85" alt="Мастер София" loading="lazy"><div><h3>София Новикова</h3><p>Визажист</p></div></article>
      </div>
    </section>

    <footer class="site-footer" id="contacts">
      <div class="footer-brand">
        <a class="brand" href="#top" aria-label="Про Бьюти — наверх">
          <span class="brand-mark">пб</span>
          <span class="brand-name">про.бьюти</span>
        </a>
        <p>Место, где забота о себе<br>становится приятной привычкой.</p>
      </div>
      <div class="footer-detail"><span>Мы рядом</span><strong>Москва</strong><small>Точный адрес подтвердим при записи</small></div>
      <div class="footer-detail"><span>График работы</span><strong>Ежедневно</strong><small>10:00 — 21:00</small></div>
      <button class="primary-button footer-button" id="footerBooking">Выбрать время <span>→</span></button>
      <div class="footer-bottom"><span>про.бьюти · студия красоты</span><a href="#top">Наверх ↑</a></div>
    </footer>
  </main>

  <div class="modal-backdrop" id="bookingModal" aria-hidden="true">
    <section class="booking-modal" role="dialog" aria-modal="true" aria-labelledby="bookingTitle">
      <button class="modal-close" data-close-modal aria-label="Закрыть">×</button>
      <div class="booking-heading"><p class="eyebrow">Онлайн-запись</p><h2 id="bookingTitle">Выберите удобное время</h2></div>
      <form id="bookingForm">
        <label>Услуга<select name="service" id="bookingService" required>${services.map(s => `<option>${s.name}</option>`).join('')}</select></label>
        <div class="form-row">
          <label>Дата<input type="date" name="date" required></label>
          <label>Время<select name="time" required><option>10:00</option><option>11:30</option><option>13:00</option><option>15:30</option><option>17:00</option><option>18:30</option></select></label>
        </div>
        <label>Имя<input type="text" name="name" placeholder="Как к вам обращаться?" required></label>
        <label>Телефон<input type="tel" name="phone" placeholder="+7 (___) ___-__-__" pattern=".{10,}" required></label>
        <button class="primary-button form-submit" type="submit">Записаться <span>→</span></button>
        <p class="form-status" id="bookingStatus" role="status"></p>
      </form>
    </section>
  </div>

  <div class="modal-backdrop" id="accountModal" aria-hidden="true">
    <section class="booking-modal account-modal" role="dialog" aria-modal="true" aria-labelledby="accountTitle">
      <button class="modal-close" data-close-modal aria-label="Закрыть">×</button>
      <div class="booking-heading"><p class="eyebrow">Личный кабинет</p><h2 id="accountTitle">Добро пожаловать</h2></div>
      <form id="accountForm">
        <label>Email<input type="email" name="email" placeholder="you@example.com" required></label>
        <label>Пароль<input type="password" name="password" placeholder="Минимум 6 символов" minlength="6" required></label>
        <button class="primary-button form-submit" type="submit">Войти <span>→</span></button>
        <button class="signup-link" type="button" id="signupToggle">Создать аккаунт</button>
        <p class="form-status" id="accountStatus" role="status"></p>
      </form>
    </section>
  </div>
`

const sidebar = document.querySelector('#sidebar')
const menuToggle = document.querySelector('#menuToggle')
menuToggle.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open')
  menuToggle.classList.toggle('open', open)
  menuToggle.setAttribute('aria-expanded', String(open))
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
})

const navLinks = [...document.querySelectorAll('.nav-link')]
function setActiveLink(id) {
  navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${id}`))
}

function updateActiveLink() {
  const sections = navLinks
    .map(link => document.querySelector(link.hash))
    .filter(Boolean)
  const marker = window.scrollY + window.innerHeight * 0.4
  let activeSection = sections[0]
  sections.forEach(section => {
    if (section.getBoundingClientRect().top + window.scrollY <= marker) activeSection = section
  })
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    activeSection = sections.at(-1)
  }
  if (activeSection) setActiveLink(activeSection.id)
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    setActiveLink(link.hash.slice(1))
    sidebar.classList.remove('open')
    menuToggle.classList.remove('open')
    menuToggle.setAttribute('aria-expanded', 'false')
    menuToggle.setAttribute('aria-label', 'Открыть меню')
  })
})
window.addEventListener('scroll', updateActiveLink, { passive: true })
window.addEventListener('resize', updateActiveLink)
updateActiveLink()

const themeToggle = document.querySelector('#themeToggle')
const themeLabel = themeToggle.querySelector('.theme-label')
const themeSymbol = themeToggle.querySelector('.theme-symbol')
const storedTheme = localStorage.getItem('probeauty-theme')
function setTheme(theme) {
  const dark = theme === 'dark'
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  document.querySelector('meta[name="theme-color"]').content = dark ? '#201a1c' : '#f7f3ed'
  themeToggle.setAttribute('aria-pressed', String(dark))
  themeLabel.textContent = dark ? 'Светлая тема' : 'Тёмная тема'
  themeSymbol.textContent = dark ? '☼' : '☾'
}
setTheme(storedTheme === 'dark' ? 'dark' : 'light')
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  localStorage.setItem('probeauty-theme', next)
  setTheme(next)
})

const bookingModal = document.querySelector('#bookingModal')
const accountModal = document.querySelector('#accountModal')
const dateInput = document.querySelector('input[name="date"]')
dateInput.min = new Date().toISOString().split('T')[0]

function openModal(modal) {
  modal.classList.add('open')
  modal.setAttribute('aria-hidden', 'false')
  document.body.classList.add('modal-open')
}
function closeModal(modal) {
  modal.classList.remove('open')
  modal.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('modal-open')
}

document.querySelectorAll('#openBooking, #heroBooking, #footerBooking, #mastersBooking, .service-image, .price-booking').forEach(button => {
  button.addEventListener('click', () => {
    const service = button.dataset.service
    if (service) document.querySelector('#bookingService').value = service
    openModal(bookingModal)
  })
})
const accountButton = document.querySelector('#openAccount')
const accountStatus = document.querySelector('#accountStatus')
let activeSession = null
function updateAccountButton(session) {
  activeSession = session
  accountButton.querySelector('.account-avatar').textContent = session?.user.email?.[0]?.toUpperCase() || 'К'
  accountButton.querySelector('small').textContent = session ? session.user.email : 'Личный кабинет'
  accountButton.querySelector('b').textContent = session ? 'Выйти' : 'Войти'
}

if (supabase) {
  supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
      console.error(error)
      return
    }
    updateAccountButton(data.session)
  })
  supabase.auth.onAuthStateChange((_event, session) => updateAccountButton(session))
}

accountButton.addEventListener('click', async () => {
  if (!activeSession || !supabase) {
    openModal(accountModal)
    return
  }
  const { error } = await supabase.auth.signOut()
  if (error) {
    accountStatus.textContent = error.message
    openModal(accountModal)
  }
})
document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', () => closeModal(button.closest('.modal-backdrop'))))
document.querySelectorAll('.modal-backdrop').forEach(modal => modal.addEventListener('click', event => {
  if (event.target === modal) closeModal(modal)
}))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') document.querySelectorAll('.modal-backdrop.open').forEach(closeModal)
})

document.querySelector('#bookingForm').addEventListener('submit', async event => {
  event.preventDefault()
  const form = event.currentTarget
  const status = document.querySelector('#bookingStatus')
  const submit = form.querySelector('[type="submit"]')
  submit.disabled = true
  status.textContent = 'Сохраняем запись…'

  const data = Object.fromEntries(new FormData(form))
  try {
    if (supabase) {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) throw sessionError
      const { error } = await supabase.from('bookings').insert({
        service: data.service,
        date: data.date,
        time: data.time,
        name: data.name,
        phone: data.phone,
        user_id: sessionData.session?.user.id ?? null
      })
      if (error) throw error
    } else {
      const saved = JSON.parse(localStorage.getItem('probeauty-bookings') || '[]')
      saved.push({ ...data, createdAt: new Date().toISOString() })
      localStorage.setItem('probeauty-bookings', JSON.stringify(saved))
    }
    status.textContent = 'Запись оформлена. Мы скоро вам позвоним!'
    form.reset()
  } catch (error) {
    console.error(error)
    status.textContent = 'Не удалось сохранить запись. Попробуйте позже.'
  } finally {
    submit.disabled = false
  }
})

let createAccount = false
document.querySelector('#signupToggle').addEventListener('click', event => {
  createAccount = !createAccount
  const submit = document.querySelector('#accountForm [type="submit"]')
  document.querySelector('#accountTitle').textContent = createAccount ? 'Создать аккаунт' : 'Добро пожаловать'
  submit.innerHTML = createAccount ? 'Создать аккаунт <span>→</span>' : 'Войти <span>→</span>'
  event.currentTarget.textContent = createAccount ? 'Уже есть аккаунт' : 'Создать аккаунт'
})

document.querySelector('#accountForm').addEventListener('submit', async event => {
  event.preventDefault()
  const form = event.currentTarget
  const status = accountStatus
  const submit = form.querySelector('[type="submit"]')
  const data = Object.fromEntries(new FormData(form))
  submit.disabled = true
  status.textContent = createAccount ? 'Создаем аккаунт…' : 'Входим…'

  try {
    if (!supabase) {
      status.textContent = 'Подключите Supabase через переменные VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY.'
      return
    }
    const action = createAccount
      ? supabase.auth.signUp({
          email: data.email,
          password: data.password,
          options: { emailRedirectTo: new URL(import.meta.env.BASE_URL, window.location.origin).href }
        })
      : supabase.auth.signInWithPassword({ email: data.email, password: data.password })
    const { data: authData, error } = await action
    if (error) throw error
    status.textContent = createAccount && !authData.session
      ? 'Аккаунт создан. Проверьте почту, чтобы подтвердить email.'
      : createAccount ? 'Аккаунт создан.' : 'Вы успешно вошли.'
  } catch (error) {
    status.textContent = error.message || 'Не удалось выполнить вход.'
  } finally {
    submit.disabled = false
  }
})

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.12 })
const revealElements = [...document.querySelectorAll('.reveal')]
revealElements.forEach(element => observer.observe(element))
function revealScrolledElements() {
  const viewportBottom = window.innerHeight + 160
  revealElements.forEach(element => {
    if (element.getBoundingClientRect().top < viewportBottom) {
      element.classList.add('visible')
      observer.unobserve(element)
    }
  })
}
window.addEventListener('scroll', revealScrolledElements, { passive: true })
window.addEventListener('resize', revealScrolledElements)
revealScrolledElements()

document.querySelectorAll('img').forEach(image => {
  image.addEventListener('error', () => {
    const placeholder = `${import.meta.env.BASE_URL}placeholder.svg`
    if (image.src !== new URL(placeholder, window.location.href).href) image.src = placeholder
  })
  if (image.complete && image.naturalWidth === 0) image.src = `${import.meta.env.BASE_URL}placeholder.svg`
})
