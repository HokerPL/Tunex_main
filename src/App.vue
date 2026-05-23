<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { ref, reactive } from 'vue'

const showLogin    = ref(false)
const showRegister = ref(false)

const loginForm = reactive({ email: '', password: '' })

const registerForm = reactive({ email: '', password: '', passwordRepeat: '' })

function lockScroll()   { document.body.style.overflow = 'hidden' }
function unlockScroll() { document.body.style.overflow = ''        }

function openLogin()  { showLogin.value = true;  lockScroll()   }
function closeLogin() { showLogin.value = false; unlockScroll() }

function openRegister()  { showRegister.value = true;  lockScroll()   }
function closeRegister() { showRegister.value = false; unlockScroll() }

function switchToRegister() { closeLogin();    openRegister() }
function switchToLogin()    { closeRegister(); openLogin()    }

function submitLogin() {
  console.log('Login:', { ...loginForm })
  closeLogin()
}

function submitRegister() {
  if (registerForm.password !== registerForm.passwordRepeat) {
    alert('Пароли не совпадают')
    return
  }
  console.log('Register:', { ...registerForm })
  closeRegister()
}
</script>
<template>
    <header class="header">
      <div class="container-header">
        <div class="header-logo">
          <a href="/"><img src="../images/TUNEX%E2%80%A8PERFOMANCE.svg" ALT=" "></a>
        </div>
        <div class="header-buttons">
          <RouterLink to="/">Главная</RouterLink>
          <RouterLink to="">Услуги</RouterLink>
          <RouterLink to="/catalogs">Каталог</RouterLink>
          <RouterLink to="/projects">Проекты</RouterLink>
          <RouterLink to="/users">О нас</RouterLink>
          <RouterLink to="/contacts">Контакты</RouterLink>
        </div>
        <div class="header-login">
          <button @click="openLogin">Вход</button>
          <button @click="openRegister">Регистрация</button>
        </div>
      </div>
    </header>
    <main>
        <RouterView />
    </main>
    <footer class="footer" id="contacts">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="../images/TUNEX%E2%80%A8PERFOMANCE.svg" alt=" ">
            <p>Тюнинг и доработка автомобилей любой сложности</p>
          </div>
          <div class="footer-col">
            <h4>Услуги</h4>
            <ul>
              <li><RouterLink to="">Чип-тюнинг</RouterLink></li>
              <li><RouterLink to="">Выхлопные системы</RouterLink></li>
              <li><RouterLink to="">Подвеска</RouterLink></li>
              <li><RouterLink to="">Тормозные системы</RouterLink></li>
              <li><RouterLink to="">Внешний тюнинг</RouterLink></li>
              <li><RouterLink to="">Интерьер</RouterLink></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Компания</h4>
            <ul>
              <li><RouterLink to="">О нас</RouterLink></li>
              <li><RouterLink to="/projects">Проекты</RouterLink></li>
              <li><RouterLink to="/catalogs">Каталог</RouterLink></li>
              <li><RouterLink to="/contacts">Контакты</RouterLink></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Контакты</h4>
            <ul>
              <li><a href="tel:+79991234567">+7 (999) 123-45-67</a></li>
              <li><a href="mailto:info@tunex.ru">info@tunex.ru</a></li>
              <li>г. Москва, ул. Тюнинга, 1</li>
              <li>Пн-Вс: 10:00 – 20:00</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2024 TUNEX PERFORMANCE. Все права защищены.</p>
        </div>
      </div>
    </footer>
  <div v-if="showLogin" class="modal-overlay" @click="closeLogin">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <div class="modal-brand">
            <span class="modal-brand-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                   stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/>
                <rect x="9" y="11" width="14" height="10" rx="2"/>
                <circle cx="12" cy="16" r="1"/>
                <circle cx="20" cy="16" r="1"/>
              </svg>
            </span>
          <div>
            <p class="brand-name">TuneX</p>
            <p class="brand-sub">Тюнинг</p>
          </div>
        </div>
        <button class="close-btn" @click="closeLogin">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="18" y1="6"  x2="6"  y2="18"/>
            <line x1="6"  y1="6"  x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <h2 class="modal-title">Войти</h2>
        <div class="field-group">
          <label class="field-label">E-Mail / Телефон</label>
          <div class="input-wrap">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <input type="text" class="field-input" placeholder="Введите E-Mail или номер телефона" v-model="loginForm.email">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Пароль</label>
          <div class="input-wrap">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input type="password" class="field-input" placeholder="Введите пароль" v-model="loginForm.password">
          </div>
        </div>
        <button class="btn-submit" @click="submitLogin">Войти</button>
        <p class="modal-note">Данные защищены и не передаются третьим лицам</p>
        <p class="modal-switch">Нет аккаунта?<button class="link-btn" @click="switchToRegister">Регистрация</button></p>
      </div>
    </div>
  </div>

  <div v-if="showRegister" class="modal-overlay" @click="closeRegister">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <div class="modal-brand">
            <span class="modal-brand-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                   stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/>
                <rect x="9" y="11" width="14" height="10" rx="2"/>
                <circle cx="12" cy="16" r="1"/>
                <circle cx="20" cy="16" r="1"/>
              </svg>
            </span>
          <div>
            <p class="brand-name">TuneX</p>
            <p class="brand-sub">Тюнинг</p>
          </div>
        </div>
        <button class="close-btn" @click="closeRegister">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="18" y1="6"  x2="6"  y2="18"/>
            <line x1="6"  y1="6"  x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <h2 class="modal-title">Регистрация</h2>
        <div class="field-group">
          <label class="field-label">E-Mail / Телефон</label>
          <div class="input-wrap">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <input type="text" class="field-input" placeholder="Введите E-Mail или номер телефона" v-model="registerForm.email">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Пароль</label>
          <div class="input-wrap">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input type="password" class="field-input" placeholder="Введите пароль" v-model="registerForm.password">
          </div>
        </div>

        <div class="field-group">
          <label class="field-label">Повторите пароль</label>
          <div class="input-wrap">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input type="password" class="field-input" placeholder="Повторите пароль" v-model="registerForm.passwordRepeat">
          </div>
        </div>
        <button class="btn-submit" @click="submitRegister">Зарегистрироваться</button>
        <p class="modal-note">Данные защищены и не передаются третьим лицам</p>
        <p class="modal-switch">Уже есть аккаунт?<button class="link-btn" @click="switchToLogin">Войти</button></p>
      </div>
    </div>
  </div>
</template>
<style>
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

.container {
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 24px;
}
/*header*/
.header-logo {
  padding: 20px 530px 20px 72px;
}
.header-buttons {
  padding: 0 32px 0 0;
  display: flex;
  align-items: center;
  flex-direction: row;
}
.header-buttons a {
  background: none;
  color: white;
  border: none;
  cursor: pointer;
  margin: 20px 20px 20px 20px;
  font-size: 20px;
  transition: all 0.3s ease-in-out;
  list-style: none;
  text-decoration: none;
}
.header-buttons a:hover {
  color: #FF3B3B;
  padding: 0 0 5px 0;
  border-bottom: 2px solid #FF3B3B;
  transform: translateY(-2px);
}
.header-buttons a:focus {
  color: #FF3B3B;
  padding: 0 0 5px 0;
  border-bottom: 2px solid #FF3B3B;
}
.header-login {
  color: white;
  display: flex;
  align-items: center;
  flex-direction: row;
  gap: 15px;
}
.header-login button:nth-child(1) {
  width: 141px;
  height: 45px;
  background: #202020;
  color: #fff;
  font-weight: bold;
  border-radius: 20px;
  border: none;
  font-size: 18px;
  letter-spacing: 2px;
}
.header-login button:nth-child(2) {
  width: 230px;
  height: 45px;
  background: #ff3b3b;
  color: #fff;
  font-weight: bold;
  border-radius: 20px;
  border: none;
  font-size: 18px;
  letter-spacing: 2px;
  margin: 0 32px 0 0 ;
}
.container-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  margin: 0 auto;
  max-width: 1920px;
  padding: 0;
}
/* ПОДВАЛ */
.footer {
  background: #0a0a0a;
  border-top: 1px solid #1e1e1e;
  padding: 56px 0 24px;
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 48px;
}
.footer-brand p { font-size: 20px; color: #555; padding: 47px 0 0 0 }
.footer-col h4 {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 16px;
}
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.footer-col ul li { font-size: 20px; color: #555; }
.footer-col ul li a { color: #555; text-decoration: none; transition: color 0.2s; }
.footer-col ul li a:hover { color: #fff; }
.footer-bottom {
  border-top: 1px solid #1a1a1a;
  padding-top: 24px;
}
.footer-bottom p { font-size: 20px; color: #333; }
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

.modal {
  background: #161616;
  border: 0.5px solid #2a2a2a;
  border-radius: 14px;
  width: 90%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideIn 0.3s ease;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 0.5px solid #2a2a2a;
  background: #1c1c1c;
  border-radius: 14px 14px 0 0;
}

.modal-brand      { display: flex; align-items: center; gap: 10px; }
.modal-brand-icon {
  width: 36px; height: 36px;
  background: #ff3b3b;
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.brand-name { font-size: 15px; font-weight: 600; color: #fff; line-height: 1.2; }
.brand-sub  { font-size: 11px; color: #666; letter-spacing: 0.1em; text-transform: uppercase; }

.close-btn {
  background: #2a2a2a;
  border: none;
  width: 32px; height: 32px;
  border-radius: 50%;
  color: #888;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  transition: background 0.2s, color 0.2s;
}
.close-btn:hover { background: #333; color: #fff; }

.modal-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
}

.modal-title {
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  color: #fff;
}

.field-group  { display: flex; flex-direction: column; gap: 6px; }
.field-label  { font-size: 11px; color: #666; letter-spacing: 0.08em; text-transform: uppercase; }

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
.input-wrap:focus-within { border-color: #ff3b3b; }
.input-wrap:focus-within .input-icon { color: #ff3b3b; }

.input-icon  { color: #444; flex-shrink: 0; transition: color 0.2s; }

.field-input {
  background: transparent;
  border: none;
  outline: none;
  font-size: 14px;
  color: #fff;
  width: 100%;
  caret-color: #ff3b3b;
}
.field-input::placeholder { color: #444; }

.btn-submit {
  width: 100%;
  height: 48px;
  background: #ff3b3b;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  color: #fff;
  letter-spacing: 0.02em;
  transition: background 0.2s, transform 0.1s;
  margin-top: 6px;
}
.btn-submit:hover  { background: #e52e2e; }
.btn-submit:active { transform: scale(0.98); }

.modal-note {
  font-size: 12px;
  color: #444;
  text-align: center;
}

.modal-switch {
  font-size: 13px;
  color: #666;
  text-align: center;
}
.link-btn {
  background: none;
  border: none;
  color: #ff3b3b;
  font-size: 13px;
  padding: 0 0 0 4px;
  text-decoration: underline;
}
.link-btn:hover { color: #e52e2e; }

@keyframes fadeIn  { from { opacity: 0 }            to { opacity: 1 }           }
@keyframes slideIn { from { transform: translateY(-24px); opacity: 0 }
  to   { transform: translateY(0);     opacity: 1 }           }
</style>