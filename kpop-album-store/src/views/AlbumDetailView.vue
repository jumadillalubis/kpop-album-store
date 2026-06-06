<script setup>
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { albums } from "../data/album.js";
import { useCartStore } from "../stores/cartStore";

const route = useRoute();
const router = useRouter();
const cart = useCartStore();

const album = computed(() =>
  albums.find((a) => a.id === Number(route.params.id)),
);

const qty = ref(1);
const showToast = ref(false);

function decrease() {
  if (qty.value > 1) qty.value--;
}
function increase() {
  if (album.value && qty.value < album.value.stock) qty.value++;
}

function addToCart() {
  if (!album.value) return;
  cart.addItem(album.value, qty.value);
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 2000);
}

function buyNow() {
  if (!album.value) return;
  cart.addItem(album.value, qty.value);
  router.push("/checkout");
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
</script>

<template>
  <div v-if="album">
    <!-- Breadcrumb -->
    <RouterLink to="/" class="back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      Kembali ke Koleksi
    </RouterLink>

    <div class="detail">
      <!-- Image -->
      <div class="detail__img-container">
        <img :src="album.image" :alt="album.title" class="detail__img" />
        <div class="detail__img-glow"></div>
      </div>

      <!-- Info -->
      <div class="detail__info">
        <span class="detail__artist">{{ album.artist }}</span>
        <h1 class="detail__title">{{ album.title }}</h1>
        <span class="detail__version">📀 {{ album.version }}</span>
        <p class="detail__price">
          Rp {{ album.price.toLocaleString("id-ID") }}
        </p>

        <div class="detail__stock">
          <span class="detail__stock-dot"></span>
          Stok tersedia: {{ album.stock }} unit
        </div>

        <hr class="detail__divider" />

        <p style="color: var(--color-text-secondary); font-size: 0.9rem; line-height: 1.7;">
          {{ album.description }}
        </p>

        <!-- Tracklist -->
        <div v-if="album.tracklist" style="margin-top: 0.25rem;">
          <p style="font-weight: 700; font-size: 0.85rem; margin-bottom: 0.5rem; color: var(--color-text-secondary);">
            TRACKLIST
          </p>
          <ol style="padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.25rem;">
            <li
              v-for="(track, idx) in album.tracklist"
              :key="idx"
              style="font-size: 0.85rem; color: var(--color-text-muted);"
            >
              {{ track }}
            </li>
          </ol>
        </div>

        <p v-if="album.releaseDate" style="font-size: 0.8rem; color: var(--color-text-muted);">
          Rilis: {{ formatDate(album.releaseDate) }}
        </p>

        <hr class="detail__divider" />

        <!-- Quantity -->
        <div class="detail__qty">
          <span class="detail__qty-label">Jumlah:</span>
          <div class="detail__qty-controls">
            <button class="detail__qty-btn" @click="decrease" :disabled="qty <= 1">−</button>
            <span class="detail__qty-value">{{ qty }}</span>
            <button class="detail__qty-btn" @click="increase" :disabled="qty >= album.stock">+</button>
          </div>
        </div>

        <!-- Actions -->
        <div class="detail__actions">
          <button class="btn btn--primary btn--lg" @click="addToCart" id="add-to-cart-btn">
            🛒 Tambah ke Keranjang
          </button>
          <button class="btn btn--secondary btn--lg" @click="buyNow" id="buy-now-btn">
            Beli Sekarang
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <Teleport to="body">
      <div class="toast" :class="{ show: showToast }">
        ✓ {{ qty }}x {{ album.title }} ditambahkan ke keranjang
      </div>
    </Teleport>
  </div>

  <!-- Not found -->
  <div v-else class="empty-state">
    <div class="empty-state__icon">😕</div>
    <p class="empty-state__title">Album tidak ditemukan</p>
    <p class="empty-state__text">Album yang kamu cari tidak tersedia.</p>
    <RouterLink to="/" class="btn btn--primary">← Kembali ke Home</RouterLink>
  </div>
</template>
