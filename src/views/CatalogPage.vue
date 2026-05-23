<script setup>
import { ref, computed, onMounted } from 'vue'

const activeCategory = ref('Все товары')
const activeBrand = ref('Все товары')
const currentPage = ref(1)
const perPage = 9
const selectedProduct = ref(null)
const showModal = ref(false)

const categories = ref([])
const brands = ref([])
const products = ref([])
const loading = ref(true)
const error = ref(null)

const filtered = computed(() => {
  if (!products.value.length) return []
  return products.value.filter(p => {
    const catOk = activeCategory.value === 'Все товары' || p.category === activeCategory.value
    const brandOk = activeBrand.value === 'Все товары' || p.brand === activeBrand.value
    return catOk && brandOk
  })
})

const totalPages = computed(() => Math.ceil(filtered.value.length / perPage))

const paginated = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filtered.value.slice(start, start + perPage)
})

const loadData = async () => {
  try {
    loading.value = true
    error.value = null

    const response = await fetch('/data.json')

    if (!response.ok) {
      throw new Error(`Ошибка загрузки данных: ${response.status}`)
    }

    const jsonData = await response.json()
    const data = jsonData.data

    categories.value = data.categories || []
    brands.value = data['brands-spare-parts'] || []
    products.value = data.products || []

  } catch (err) {
    console.error('Ошибка при загрузке данных:', err)
    error.value = 'Не удалось загрузить данные. Пожалуйста, обновите страницу.'
  } finally {
    loading.value = false
  }
}

function setCategory(c) {
  activeCategory.value = c
  currentPage.value = 1
}

function setBrand(b) {
  activeBrand.value = b
  currentPage.value = 1
}

function goToPage(p) {
  currentPage.value = p
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function openModal(product) {
  selectedProduct.value = product
  showModal.value = true
  document.body.style.overflow = 'hidden'
}

function closeModal() {
  showModal.value = false
  selectedProduct.value = null
  document.body.style.overflow = ''
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <section class="catalog-section">
    <div class="catalog-container">
      <div class="catalog-header">
        <h2 class="catalog-title">КАТАЛОГ ТОВАРОВ</h2>
        <p class="catalog-breadcrumb">
          <router-link to="/">Главная</router-link>
          <span> / Каталог</span>
        </p>
      </div>

      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Загрузка каталога...</p>
      </div>

      <div v-else-if="error" class="error-state">
        <p>{{ error }}</p>
        <button @click="loadData" class="retry-btn">Попробовать снова</button>
      </div>

      <div v-else class="catalog-body">
        <aside class="catalog-sidebar">
          <div class="sidebar-block">
            <h3 class="sidebar-heading">Категории</h3>
            <ul class="sidebar-list">
              <li
                  v-for="cat in categories"
                  :key="cat"
                  class="sidebar-item"
                  :class="{ active: activeCategory === cat }"
                  @click="setCategory(cat)"
              >{{ cat }}</li>
            </ul>
          </div>

          <div class="sidebar-block">
            <h3 class="sidebar-heading">Производители</h3>
            <ul class="sidebar-list">
              <li
                  v-for="brand in brands"
                  :key="brand"
                  class="sidebar-item"
                  :class="{ active: activeBrand === brand }"
                  @click="setBrand(brand)"
              >{{ brand }}</li>
            </ul>
          </div>
        </aside>

        <div class="catalog-main">
          <div class="catalog-grid" v-if="paginated.length">
            <div
                v-for="product in paginated"
                :key="product.id"
                class="product-card"
                @click="openModal(product)"
            >
              <div class="product-img-wrap">
                <img
                    v-if="product.img && product.img !== ''"
                    :src="product.img"
                    :alt="product.name"
                    class="product-img"
                />
                <div v-else class="product-img-placeholder"></div>
              </div>
              <div class="product-info">
                <span class="product-name">{{ product.name }}</span>
                <span class="product-price">{{ product.price }}</span>
              </div>
            </div>
          </div>

          <p v-else class="catalog-empty">Товары не найдены</p>

          <div class="pagination" v-if="totalPages > 1">
            <button
                class="page-btn"
                :class="{ active: currentPage === p }"
                v-for="p in totalPages"
                :key="p"
                @click="goToPage(p)"
            >{{ p }}</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-container" @click.stop>
        <button class="modal-close" @click="closeModal">&times;</button>

        <div class="modal-content">
          <div class="modal-image">
            <img
                v-if="selectedProduct?.img && selectedProduct.img !== ''"
                :src="selectedProduct.img"
                :alt="selectedProduct.name"
            />
            <div v-else class="modal-image-placeholder"></div>
          </div>

          <div class="modal-info">
            <h3 class="modal-title">{{ selectedProduct?.name }}</h3>
            <p class="modal-category">Категория: {{ selectedProduct?.category }}</p>
            <p class="modal-brand">Производитель: {{ selectedProduct?.brand }}</p>
            <p class="modal-price">{{ selectedProduct?.price }}</p>

            <div class="modal-description">
              <h4>Описание</h4>
              <p>
                Высококачественный {{ selectedProduct?.name.toLowerCase() }}
                от производителя {{ selectedProduct?.brand }}.
                Идеально подходит для тюнинга и улучшения характеристик вашего автомобиля.
              </p>
            </div>

            <div class="modal-actions">
              <button class="btn-buy">Добавить в корзину</button>
              <button class="btn-contact">Связаться с нами</button>
            </div>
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

.catalog-section {
  background-color: #0d0d0d;
  min-height: 100vh;
  color: #ffffff;
  font-family: "Inter", Helvetica, sans-serif;
}

.catalog-container {
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 73px;
}

.catalog-header {
  padding: 50px 0 36px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.catalog-title {
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 4px;
  color: #ffffff;
}

.catalog-breadcrumb {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 2px;
}

.catalog-breadcrumb a {
  color: #ff3b3b;
  text-decoration: none;
}

.catalog-breadcrumb span {
  color: #898989;
}

.loading-state,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 20px;
}

.loading-state p,
.error-state p {
  color: #898989;
  font-size: 18px;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 3px solid #161515;
  border-top-color: #ff3b3b;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.retry-btn {
  background: #ff3b3b;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}

.retry-btn:hover {
  background: #cc2f2f;
}

.catalog-body {
  display: flex;
  align-items: flex-start;
  gap: 28px;
  padding-bottom: 80px;
}

.catalog-sidebar {
  width: 350px;
  min-width: 200px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar-block {
  background: #161515;
  border-radius: 16px;
  padding: 22px 18px;
}

.sidebar-heading {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #ffffff;
  margin-bottom: 14px;
  text-transform: uppercase;
}

.sidebar-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sidebar-item {
  font-size: 18px;
  font-weight: 400;
  color: #898989;
  cursor: pointer;
  transition: color 0.2s;
  user-select: none;
}

.sidebar-item:hover {
  color: #ffffff;
}

.sidebar-item.active {
  color: #ff3b3b;
  font-weight: 700;
}

.catalog-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.catalog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.product-card {
  background: #161515;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
}

.product-img-wrap {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.product-img-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1c1c1c 0%, #242424 50%, #1a1a1a 100%);
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px 20px;
}

.product-name {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.4;
}

.product-price {
  font-size: 15px;
  font-weight: 700;
  color: #898989;
}

.catalog-empty {
  font-size: 20px;
  color: #898989;
  text-align: center;
  padding: 60px 0;
}

.pagination {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.page-btn {
  background: #161515;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  color: #898989;
  font-family: "Inter", Helvetica, sans-serif;
  font-size: 16px;
  font-weight: 700;
  width: 44px;
  height: 44px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.page-btn:hover {
  background: #222;
  color: #ffffff;
  border-color: #444;
}

.page-btn.active {
  background: #ff3b3b;
  border-color: #ff3b3b;
  color: #ffffff;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-container {
  background: #161515;
  border-radius: 24px;
  width: 1000px;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: #ff3b3b;
  border: none;
  color: white;
  font-size: 30px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  z-index: 1;
}

.modal-close:hover {
  background: #cc2f2f;
}

.modal-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  padding: 30px;
}

.modal-image {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 16px;
  overflow: hidden;
  background: #0d0d0d;
}

.modal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1c1c1c 0%, #242424 50%, #1a1a1a 100%);
}

.modal-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.modal-title {
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.3;
}

.modal-category,
.modal-brand {
  font-size: 16px;
  color: #898989;
}

.modal-price {
  font-size: 32px;
  font-weight: 700;
  color: #ff3b3b;
  margin: 10px 0;
}

.modal-description h4 {
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 10px;
}

.modal-description p {
  font-size: 15px;
  color: #898989;
  line-height: 1.6;
}

.modal-actions {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.btn-buy,
.btn-contact {
  flex: 1;
  padding: 14px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-buy {
  background: #ff3b3b;
  color: white;
}

.btn-buy:hover {
  background: #cc2f2f;
}

.btn-contact {
  background: #2a2a2a;
  color: #ffffff;
}

.btn-contact:hover {
  background: #3a3a3a;
}
</style>