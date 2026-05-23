<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'


</script>

<template>
  <section class="section-cta">
    <div class="container">
      <div class="cta-card">
        <div class="cta-info">
          <h2>КОНТАКТЫ</h2>
          <p>
            <router-link to="/">Главная</router-link> /
            <span>{{ $route.params.id ? `товар / ${$route.params.id}` : 'Контакты' }}</span>
          </p>
        </div>
      </div>
        <div class="info-board">
          <div class="cta-info-blok">
            <div class="tel">
              <p class="tel"><img src="../../images/Vector39.svg" alt=" ">Телефон <br> +7(999) 123-45-67</p>
            </div>
            <div class="address">
              <p class="address"><img src="../../images/Group41.svg" alt=" ">г.Москва, ул.Тюнинга, 1</p>
            </div>
            <div class="email">
              <p class="email"><img src="../../images/Group42.svg" alt=" ">E-MAIL <br> info@tunex.ru</p>
            </div>
            <div class="time">
              <p class="time"><img src="../../images/Group43.svg" alt=" ">Режим работы <br>Ежедневно с 10:00 до 20:00</p>
            </div>
            <div class="social-icon">
              <div class="vk">
                <a href="https://vk.com/findexpl"><img src="../../images/vk.svg" alt=" "></a>
              </div>
              <div class="tg">
                <a href="https://t.me/kbas228"><img src="../../images/tg.svg" alt=" "></a>
              </div>
              <div class="youtube">
                <a href="https://www.youtube.com/@findexpl897"><img src="../../images/youtube16.svg" alt=" "></a>
              </div>
            </div>
          </div>
          <div class="cta-blok-carta">
            <div style="position:relative;overflow:hidden;"><a href="https://yandex.ru/maps/org/tolex_tuning_leksus/171666599398/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:0px;">Tolex Tuning Лексус</a><a href="https://yandex.ru/maps/213/moscow/category/car_service_auto_repair/184105246/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:14px;">Автосервис, автотехцентр в Москве</a><a href="https://yandex.ru/maps/213/moscow/category/tuning_studio/184105250/?utm_medium=mapframe&utm_source=maps" style="color:#eee;font-size:12px;position:absolute;top:28px;">Студия тюнинга в Москве</a><iframe src="https://yandex.ru/map-widget/v1/?ll=37.794236%2C55.727582&mode=search&oid=171666599398&ol=biz&sll=37.932380%2C55.675593&sspn=1.057412%2C0.485200&text=%D0%A2%D1%8E%D0%BD%D0%B8%D0%BD%D0%B3&z=11.13" width="1190" height="828" frameborder="1" allowfullscreen="true" style="position:relative;"></iframe></div>
          </div>
        </div>
    </div>
  </section>
</template>
<style scoped>
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.container {
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 24px;
}
.section-cta {
  padding: 0;
}
.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  gap: 45px;
  padding: 30px 0 0 50px;
}
.info-board {
  display: flex;
  flex-direction: row;
}
.cta-info a {
  text-decoration: none;
  color: #ff3b3b;
  font-size: 20px;
  letter-spacing: 2px;
  font-weight: 700;
}
.cta-info span {
  color: #898989;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 2px;
}
.cta-card {
  background: none;
}
.cta-info h2 {
  letter-spacing: 8px;
  font-size: 48px;
  font-weight: 700;
}
.cta-info {
  display: flex;
  justify-content: flex-start;
  flex-direction: column;
  padding: 50px 0 0 50px;
}
.cta-card {
  height: 250px;
  min-height: 250px;

}
.cta-info-blok {
  display: flex;
  align-items: start;
  gap: 66px;
  flex-direction: column;
  width: 552px;
  height: 828px;
  padding: 144px 0 0 50px;
  background: #161616;
  border-radius: 30px;
}
.cta-blok-carta {
  width: 1190px;
  height: 828px;
}
.email p, .tel p, .address p , .time p{
  display: flex;
  gap: 44px;
  font-size: 20px;
}
</style>