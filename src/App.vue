<script setup>
import { RouterLink, RouterView } from "vue-router";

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
          <RouterLink to="">О нас</RouterLink>
          <RouterLink to="/contacts">Контакты</RouterLink>
        </div>
        <div class="header-times-phone">
          <p><img src="../images/Vector.svg" alt=" ">+7(999) 123-45-67</p>
          <p>Ежедневно с 10:00 до 20:00</p>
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
  padding: 20px 602px 20px 72px;
}
.header-buttons {
  padding: 0 104px 0 0;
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
.header-times-phone {
  color: white;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  position: relative;
  top: -10px;
  p {
    padding: 0 0 5px 0;
    img {
      padding: 0 10px 0 0;
    }
  }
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
.header-times-phone {
  color: white;
  padding: 40px 67px 0 0;
  p {
    padding: 0 0 5px 0;
    img {
      padding: 0 10px 0 0;
    }
  }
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

</style>