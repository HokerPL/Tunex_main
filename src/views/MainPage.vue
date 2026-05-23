<script setup>
import { ref, computed, onMounted} from 'vue'
import { reactive } from 'vue'

const dataRef = ref()
const projectIndex = ref(0)
const projects = ref([])
const brands = ref([])
const stats = ref([])
const loading = ref(true)
const error = ref(null)
const catalogs = ref([])

// Состояния
const showModal = ref(false)
const consult = ref(null)

const props = defineProps({
  showModal: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'submit'])

const form = reactive({
  lastName: '',
  firstName: '',
  phone: ''
})

const submitForm = () => {
  emit('submit', { ...form })
}
// Открытие модального окна
function openModal(data) {
  consult.value = data
  showModal.value = true
  document.body.style.overflow = 'hidden'  // Блокируем скролл body
}

// Закрытие модального окна
function closeModal() {
  showModal.value = false
  consult.value = null
  document.body.style.overflow = ''  // Возвращаем скролл
}

// Закрытие по клавише Esc
function handleEscKey(event) {
  if (event.key === 'Escape' && showModal.value) {
    closeModal()
  }
}

  onMounted( async () => {
  const res = await fetch('../data.json').then(res => res.json())
  dataRef.value = res.data
  console.log(123, res)
})
const advantages = [
  { icon: '../images/Vector1.svg', title: 'Больше мощности', desc: 'Увеличение мощности до 40%'  },
  { icon: '../images/Group8.svg', title: 'Надежность', desc: 'Только качественные компоненты' },
  { icon: '../images/Group10.svg', title: 'Индивидуальный подход', desc: 'Решения под задачи каждого клиента' },
  { icon: '../images/Group12.svg', title: 'Гарантия', desc: 'Гарантия на все работы и запчасти' },
]
const services = [
  {
    title: 'Чип тюнинг',
    desc: 'Увеличение мощности двигателя и оптимизация параметров',
    icon: '../images/Vector1.svg',
    image: '../images/dvigatel.webp',
  },
  {
    title: 'Выхлопная система',
    desc: 'Установка спортивных выхлопных систем и даунпайпов',
    icon: '../images/Group17.svg',
    image: '../images/vihlop.webp'
  },
  {
    title: 'Подвеска',
    desc: 'Улучшения упраляемости и установка спортивной подвески',
    icon: '../images/Vector(1).svg',
    image: '../images/podveska.jpg',
  },
  {
    title: 'Внешний тюнинг',
    desc: 'Аэродинамические обвесы, спойлеры, диффузоры и многое другое',
    icon: '../images/Group20.svg',
    image: '../images/images11.png'
  },
]
const loadData = async () => {
  try {
    loading.value = true
    const response = await fetch('/data.json')
    if (!response.ok)  new Error('Ошибка загрузки данных')
    const jsonData = await response.json()


    projects.value = jsonData.data.projects
    brands.value = jsonData.data.brands
    stats.value = jsonData.data.stats

    console.log('Данные загружены:', { projects: projects.value, brands: brands.value, stats: stats.value })
  } catch (err) {
    error.value = err.message
    console.error('Ошибка:', err)
  } finally {
    loading.value = false
  }
}
const visibleProjects = computed(() => {
  if (!projects.value || projects.value.length === 0) return []
  const r = []
  for (let i = 0; i < 3; i++) {
    const idx = (projectIndex.value + i) % projects.value.length
    r.push(projects.value[idx])
  }
  return r
})
// Следующий проект
const nextProject = () => {
  if (projects.value && projects.value.length) {
    projectIndex.value = (projectIndex.value + 1) % projects.value.length
  }
}
// Предыдущий проект
const prevProject = () => {
  if (projects.value && projects.value.length) {
    projectIndex.value = (projectIndex.value - 1 + projects.value.length) % projects.value.length
  }
}
// Загружаем данные
onMounted(() => {
  loadData()
})
</script>

<template>
  <section class="background">
    <section class="start">
      <div class="container">
        <div class="home-page">
          <div class="home-page-text">
            <p>РАСКРОЙ ПОТЕНЦИАЛ СВОЕГО АВТО</p>
            <h1>ТЮНИНГ<br>
              И ДОРАБОТКА<br>
              <span>АВТОМОБИЛЕЙ</span></h1>
            <p>Повышаем мощность, улучшаем внешний вид<br>
              и делаем ваш автомобиль уникальный </p>
          </div>
          <div class="home-page-button">
            <button>Наши услуги<img src="../../images/right-strelka.svg" alt=" "></button>
            <a href="/projects">Смотреть проекты</a>
          </div>
        </div>
      </div>
    </section>
  </section>

  <section class="advantages">
    <div class="container">
      <div class="advantages-grid">
        <div v-for="(item, i) in advantages" :key="i" class="adv-item">
          <img :src="item.icon" alt="" class="adv-icon" />
          <div>
            <p class="adv-title">{{ item.title }}</p>
            <p class="adv-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="services">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">Наши услуги</h2>
          <span class="title-line"></span>
        </div>
        <a href="#" class="link-red">СМОТРЕТЬ ВСЕ УСЛУГИ →</a>
      </div>
      <div class="services-grid">
        <div v-for="(s, i) in services" :key="i" class="service-card">
          <div class="card-img-wrap">
            <img :src="s.image" :alt="s.title" class="card-img" width="50" height="50" />
            <img :src="s.icon" alt="" class="card-badge" />
          </div>
          <div class="card-body">
            <h3>{{ s.title }}</h3>
            <p>{{ s.desc }}</p>
            <a href="#" class="link-red">Подробнее<img src="../../images/right-strelka-red.svg" alt=" " width="25"></a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-dark" id="projects">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">Наши проекты</h2>
          <span class="title-line"></span>
        </div>
        <a href="/projects" class="link-red">СМОТРЕТЬ ВСЕ ПРОЕКТЫ →</a>
      </div>
      <div class="slider-wrap">
        <button class="slider-btn" @click="prevProject" aria-label="Назад"><img src="../../images/Group39.svg" alt=" " width="25"></button>
        <div class="projects-grid">
          <div v-for="p in visibleProjects" :key="p.id" class="project-card">
            <div class="project-img-wrap">
              <img :src="p.image" :alt="p.title" />
            </div>
            <div class="card-body">
              <h3>{{ p.title }}</h3>
              <p>{{ p.desc }}</p>
              <a href="#" class="link-red sm">СМОТРЕТЬ ПРОЕКТ →</a>
            </div>
          </div>
        </div>
        <button class="slider-btn" @click="nextProject" aria-label="Вперёд"><img src="../../images/right-strelka.svg" alt=" " width="25"></button>
      </div>
    </div>
  </section>

  <section class="section" id="whyus">
    <div class="container">
      <h2 class="section-title">Почему выбирают нас</h2>
      <span class="title-line"></span>
      <div v-if="loading" class="loading-text">Загрузка статистики...</div>
      <div v-else-if="error" class="error-text">{{ error }}</div>
      <div v-else class="stats-grid">
        <div v-for="stat in stats" :key="stat.id" class="stat-card">
          <img :src="stat.icon" alt="" class="stat-icon" />
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-dark" id="brands">
    <div class="container">
      <h2 class="section-title">Мы работаем только с лучшими брендами</h2>
      <span class="title-line"></span>
      <div v-if="loading" class="loading-text">Загрузка брендов...</div>
      <div v-else-if="error" class="error-text">{{ error }}</div>
      <div v-else class="brands-grid">
        <div v-for="brand in brands" :key="brand.id" class="brand-item">
          <img :src="brand.logo" :alt="brand.name" />
        </div>
      </div>
    </div>
  </section>

  <section class="section-cta">
    <div class="container">
      <div class="cta-card">
        <div class="cta-info">
          <h2>ГОТОВЫ УЛУЧШИТЬ СВОЙ АВТОМОБИЛЬ?</h2>
          <p>Свяжитесь с нами для получения бесплатной консультации и расчёта стоимости работ</p>
          <button @click="openModal" class="btn-red-cta">ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ <span class="arrow">→</span></button>
        </div>
        <div class="cta-image">
          <img src="../../images/pexels-aj4xo-30822859.jpg" alt="Audi Wheel" />
        </div>
      </div>
    </div>
    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-container" @click.stop>
        <div class="modal-content">

          <div class="modal-title">
            <div class="modal-brand">
              <div class="modal-brand-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/>
                  <rect x="9" y="11" width="14" height="10" rx="2"/>
                  <circle cx="12" cy="16" r="1"/>
                  <circle cx="20" cy="16" r="1"/>
                </svg>
              </div>
              <div>
                <p class="brand-name">TuneX</p>
                <p class="brand-sub">Тюнинг</p>
              </div>
            </div>
            <button class="close-btn" @click="closeModal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div class="modal-pogtitle">Получить консультацию</div>
          <p class="modal-subtitle">Оставьте заявку — свяжемся в течение часа</p>

          <div class="modal-info">
            <div class="field-group">
              <label class="field-label">Фамилия</label>
              <div class="input-wrap">
                <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <input type="text" class="fio-input" placeholder="Введите фамилию" v-model="form.lastName">
              </div>
            </div>

            <div class="field-group">
              <label class="field-label">Имя</label>
              <div class="input-wrap">
                <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M8 12h8M8 8h4"/>
                </svg>
                <input type="text" class="fio-input" placeholder="Введите имя" v-model="form.firstName">
              </div>
            </div>

            <div class="field-group">
              <label class="field-label">Номер телефона</label>
              <div class="input-wrap">
                <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8 8.91a16 16 0 0 0 7 7l.91-1.02a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <input type="tel" class="tel-input" placeholder="+7 (___) ___-__-__" v-model="form.phone">
              </div>
            </div>
          </div>

          <div class="modal-btn">
            <button type="button" class="sumbit-btn-modal" @click="submitForm">
              Оставить заявку
            </button>
            <p class="modal-note">Данные защищены и не передаются третьим лицам</p>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

.modal-container {
  background: #161616;
  border-radius: 14px;
  max-width: 480px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  border: 0.5px solid #2a2a2a;
  animation: slideIn 0.3s ease;
}

.modal-content {
  padding: 0;
}

/* Шапка */
.modal-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 0.5px solid #2a2a2a;
  background: #1c1c1c;
  border-radius: 14px 14px 0 0;
}

.modal-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.modal-brand-icon {
  width: 36px;
  height: 36px;
  background: #ff3b3b;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-name {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.2;
}

.brand-sub {
  margin: 0;
  font-size: 11px;
  color: #666;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.close-btn {
  background: #2a2a2a;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  color: #888;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, color 0.2s;
  flex-shrink: 0;
}

.close-btn:hover {
  background: #333;
  color: #fff;
}

/* Заголовок формы */
.modal-pogtitle {
  padding: 20px 20px 4px;
  font-size: 20px;
  font-weight: 600;
  color: #ffffff;
}

.modal-subtitle {
  margin: 0;
  padding: 0 20px 16px;
  font-size: 13px;
  color: #666;
}

/* Поля */
.modal-info {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 0 20px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-label {
  font-size: 11px;
  color: #666;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.input-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #1c1c1c;
  border: 0.5px solid #2a2a2a;
  border-radius: 8px;
  padding: 0 12px;
  height: 44px;
  transition: border-color 0.2s;
}

.input-wrap:focus-within {
  border-color: #ff3b3b;
}

.input-icon {
  color: #444;
  flex-shrink: 0;
  transition: color 0.2s;
}

.input-wrap:focus-within .input-icon {
  color: #ff3b3b;
}

.fio-input,
.tel-input {
  background: transparent;
  border: none;
  outline: none;
  font-size: 14px;
  color: #ffffff;
  width: 100%;
  caret-color: #ff3b3b;
}

.fio-input::placeholder,
.tel-input::placeholder {
  color: #444;
}

/* Кнопка */
.modal-btn {
  padding: 20px;
}

.sumbit-btn-modal {
  width: 100%;
  height: 48px;
  background: #ff3b3b;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  letter-spacing: 0.02em;
}

.sumbit-btn-modal:hover {
  background: #e52e2e;
}

.sumbit-btn-modal:active {
  transform: scale(0.98);
}

.modal-note {
  margin: 10px 0 0;
  font-size: 12px;
  color: #444;
  text-align: center;
}

/* Анимации */
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes slideIn {
  from { transform: translateY(-24px); opacity: 0; }
  to   { transform: translateY(0);    opacity: 1; }
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
button {
  cursor: pointer;
}
body {
  background: #0a0a0a;
  color: #fff;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
}
.section-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin: 0 0 80px 0;
  align-items: center;
}
.container {
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 24px;
}
.loading-text, .error-text {
  text-align: center;
  padding: 40px;
  font-size: 18px;
}
.background {
  width: 100%;
  background: url("../../images/m4.png") no-repeat center center;
  display: flex;
  background-size: clamp(1920px, 3px, 1080px);
  flex-direction: column;
}
.error-text {
  color: #ff3b3b;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  flex: 1;
  min-height: 400px;
}
.link-red {
  color: #c0392b;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-decoration: none;
  transition: opacity 0.2s;

}
.link-red:hover {
  opacity: 1;
  font-weight: bold;

}
.link-red.sm {
  font-size: 20px;
}

.title-line {
  display: block;
  width: 75px;
  height: 5px;
  background: #c0392b;
  border-radius: 2px;
  margin-top: 23px;
}

.section-title {
  font-size: clamp(48px, 3vw, 32px);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
}
/*Главная страница*/
.home-page-text {
  color: white;
}
.home-page-text p:nth-child(1) {
  color: #FF3B3B;
  padding: 150px 0 21px 72px;
  font-weight: bold;
}
.home-page-text h1 {
  padding: 0 0 62px 72px;
  font-size: 64px;
  font-family: Inter, sans-serif;
  letter-spacing: 18px;
}
.home-page-text p:nth-child(3) {
  padding: 0 0 24px 72px;
  font-size: 24px;
}
.home-page-button {
  display: flex;
  flex-direction: row;
  margin: 0 0 155px 0;
}
.home-page-button button:nth-child(1) {
  background: #FF3B3B;
  font-family: Inter, sans-serif;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 250px;
  height: 80px;
  border-radius: 10px;
  color: white;
  gap: 17px;
  margin: 12px 35px 0 72px;
}
.home-page-button a:nth-child(2) {
  background: #3B3B3B;
  width: 250px;
  height: 80px;
  border-radius: 10px;
  font-size: 20px;
  font-family: Inter, sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 12px 0 0 0;
  text-decoration: none;
  color: white;
}
.home-page-button button:hover, .home-page-button a:hover{
  animation: shadowPulse 1s infinite alternate ease-in-out;
}

/* Достижения */
.advantages {
  background: #141414;
  border-top: 1px solid #1e1e1e;
  border-bottom: 1px solid #1e1e1e;
  padding: 80px 0;
}
.advantages-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
}
.adv-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 0 28px;
  border-right: 1px solid #2e2e2e;
}
.adv-item:first-child {
  padding-left: 0;
}
.adv-item:last-child {
  border-right: none; padding-right: 0;
}
.adv-icon {
  width: 40px; height: 40px; flex-shrink: 0; position: relative; top: -20px   ;
}
.adv-title {
  font-size: 20px; font-weight: 700; color: #fff; margin-bottom: 4px;
}
.adv-desc {
  font-size: 20px; color: #888; line-height: 1.4;
}

/* секции */
.section {
  background: #111;
  padding: 72px 0;
}
.section-dark {
  background: #0d0d0d;
  padding: 72px 0;
}

/* Услуги */
.services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

}
.service-card {
  background: #1c1c1c;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
}  .service-card:hover {
     animation: shadowPulse 1s infinite alternate ease-in-out;
   }
@keyframes shadowPulse {
  0% {
    box-shadow: 0 0 0 0 #FF3B3B;
  }
  100% {
    box-shadow: 0 0 0 2px #FF3B3B;

  }
}
.service-card:hover { transform: translateY(-4px); }
.card-img-wrap {
  position: relative;
  width: 460px;
  height: 270px;
  background: #252525;
  overflow: hidden;
}
.card-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.card-badge {
  position: absolute;
  bottom: 10px; left: 20px;
  width: 76px; height: 57px;
  padding: 10px;
  border-radius: 20px;
  background: #260909;
}
.card-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 33px;
}
.card-body h3 { font-size: 24px; font-weight: 700; color: #fff; line-height: 1.3; }
.card-body p { font-size: 20px; color: #888; line-height: 1.6; }

/* Проекты */
.slider-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}
.slider-btn {
  background: #1c1c1c;
  border: 1px solid #333;
  color: #fff;
  font-size: 30px;
  width: 50px; height: 50px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, border-color 0.2s;
}
.slider-btn:hover { background: #c0392b; border-color: #c0392b; }
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 41px;
  flex: 1;
}
.project-card:hover {
  border: 0.2px solid #FF3B3B;
  box-shadow: 0 0 20px #FF3B3B, 0 0 10px #FF3B3B;
  animation: shadowPulse 1s infinite alternate ease-in-out;
}
@keyframes shadowPulse {
  0% {
    box-shadow: 0 0 0 0 #FF3B3B;
  }
  100% {
    box-shadow: 0 0 0 2px #FF3B3B;

  }
}
.project-card { background: #1c1c1c; border-radius: 8px; overflow: hidden; }
.project-img-wrap {
  aspect-ratio: 16/10;
  background: #252525;
  overflow: hidden;
}
.project-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }

/* Почему нас */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 36px;
}
.stat-card {
  background: #1c1c1c;
  border-radius: 8px;
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border: 1px solid #2a2a2a;
  transition: border-color 0.2s;
}
.stat-card:hover { border-color: #c0392b; }
.stat-icon { width: 50px; height: 50px; }
.stat-value { font-size: 30px; font-weight: 900; color: #fff; line-height: 1; }
.stat-label { font-size: 20px; color: #888; line-height: 1.4; }

/* БРЕНДЫ */
.brands-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  margin-top: 36px;
  background: #898989;
}
.brand-item {
  border-radius: 8px;
  padding: 20px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s, border-color 0.2s;
}
.brand-item img {
  width: 225px;
  max-height: 95px;
}

/* CTA */
.section-cta {
  padding: 80px 0;
  background: #0a0a0a;
}

.cta-card {
  display: flex;
  background: #000;
  border-radius: 4px;
  overflow: hidden;
  min-height: 400px;
}

.cta-info {
  flex: 1;
  padding: 60px 72px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.cta-info h2 {
  font-size: 42px;
  font-weight: 900;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 24px;
  text-transform: uppercase;
}

.cta-info p {
  font-size: 20px;
  color: #888;
  margin-bottom: 40px;
  max-width: 400px;
  line-height: 1.5;
}

.btn-red-cta {
  background: #FF3B3B;
  color: #fff;
  text-decoration: none;
  font-weight: bold;
  font-size: 20px;
  padding: 20px 60px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  gap: 15px;
  width: 443px;
  transition: 0.3s;
}

.btn-red-cta:hover {
  background: #d32f2f;
  transform: translateY(-3px);
}

.cta-image {
  flex: 1;
}

.cta-image img {
  width: 814px;
  height: 493px;
  object-fit: cover;
}

</style>