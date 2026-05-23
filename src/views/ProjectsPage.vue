<script setup>
import { ref } from 'vue'

const activeFilter = ref('ВСЕ')
const filters = ['ВСЕ', 'BMW', 'MERCEDES', 'AUDI', 'TOYOTA', 'NISSAN', 'DODGE', 'MACLAREN']

const projects = [
  {
    id: 1,
    name: 'MCLAREN 750S',
    desc: 'Stage 2, выхлоп, подвеска',
    brand: 'MACLAREN',
    img: '../../images/mclaren.png',
  },
  {
    id: 2,
    name: 'NISSAN GT-R R35',
    desc: 'Stage 3, выхлоп, интеркулер',
    brand: 'NISSAN',
    img: '../../images/gtr35.png',
  },
  {
    id: 3,
    name: 'DODGE CHALLENGER',
    desc: 'Stage 2, выхлоп, аэродинамика',
    brand: 'DODGE',
    img: '../../images/dodge.png',
  },
  {
    id: 4,
    name: 'TOYOTA CHASER',
    desc: 'Stage 3, выхлоп, подвеска',
    brand: 'TOYOTA',
    img: '../../images/chaser.png',
  },
  {
    id: 5,
    name: 'BMW E39',
    desc: 'Stage 2, подвеска, чип',
    brand: 'BMW',
    img: '../../images/e39.png',
  },
  {
    id: 6,
    name: 'BMW M5 F90 CS',
    desc: 'Stage 1, выхлоп, чип',
    brand: 'BMW',
    img: '../../images/m5f90 cs.png',
  },
  {
    id: 7,
    name: 'AUDI RS6',
    desc: 'Stage 2, выхлоп, тормоза',
    brand: 'AUDI',
    img: '../../images/audirs6.png',
  },
  {
    id: 8,
    name: 'MERCEDES AMG GT',
    desc: 'Stage 1, выхлоп, чип',
    brand: 'MERCEDES',
    img: '../../images/amggt.png',
  },
  {
    id: 9,
    name: 'NISSAN R34 GT-R',
    desc: 'Stage 3, аэродинамика, тормоза, чип',
    brand: 'NISSAN',
    img: '../../images/skyline.png',
  },
]

const filteredProjects = ref(projects)

function setFilter(f) {
  activeFilter.value = f
  filteredProjects.value = f === 'ВСЕ' ? projects : projects.filter(p => p.brand === f)
}
</script>

<template>
  <section class="projects-section">
    <div class="projects-container">
      <div class="projects-header">
        <h2 class="projects-title">НАШИ ПРОЕКТЫ</h2>
        <p class="projects-breadcrumb">
          <router-link to="/">Главная</router-link>
          <span> / Проекты</span>
        </p>
      </div>
      <nav class="projects-filters">
        <button
            v-for="f in filters"
            :key="f"
            class="filter-btn"
            :class="{ active: activeFilter === f }"
            @click="setFilter(f)"
        >
          {{ f }}
          <span v-if="activeFilter === f" class="filter-line"></span>
        </button>
      </nav>
      <div class="projects-grid">
        <div
            v-for="project in filteredProjects"
            :key="project.id"
            class="project-card"
            :class="{ 'project-card--active': project.active }"
        >
          <div class="project-img-wrap">
            <img
                :src="project.img"
                :alt="project.name"
                class="project-img"
            />
          </div>
          <div class="project-labels">
            <span class="project-name">{{ project.name }}</span>
            <span class="project-desc">{{ project.desc }}</span>
          </div>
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

.projects-section {
  background-color: #0d0d0d;
  min-height: 100vh;
  color: #ffffff;
  font-family: "Inter", Helvetica, sans-serif;
}

.projects-container {
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 73px;
}

.projects-header {
  height: 250px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 50px;
  gap: 20px;
}

.projects-title {
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 5px;
  color: #ffffff;
}

.projects-breadcrumb {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.projects-breadcrumb a {
  color: #ff3b3b;
  text-decoration: none;
}

.projects-breadcrumb span {
  color: #898989;
}

.projects-filters {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 55px;
  padding-bottom: 30px;
  flex-wrap: wrap;
}

.filter-btn {
  background: none;
  border: none;
  color: #ffffff;
  font-family: "Inter", Helvetica, sans-serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 1.6px;
  cursor: pointer;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  transition: color 0.2s;
}

.filter-btn.active {
  color: #ff3b3b;
}

.filter-line {
  display: block;
  width: 44px;
  height: 4px;
  background: #ff3b3b;
  border-radius: 2px;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  padding: 30px 0 80px;
}

.project-card {
  background: #161515;
  border-radius: 30px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.25s ease;
}

.project-card:hover {
  transform: translateY(-4px);
}

.project-img-wrap {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.project-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.project-labels {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 24px 22px;
}

.project-name {
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.5px;
}

.project-desc {
  font-size: 20px;
  font-weight: 700;
  color: #ff0606;
}
</style>