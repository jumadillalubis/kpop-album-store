<script setup>
import { useCartStore } from "../stores/cartStore";

const cart = useCartStore();

const shipping = 15000;
</script>

<template>
  <div>
    <RouterLink to="/" class="back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      Kembali ke Koleksi
    </RouterLink>

    <div class="cart-page__header">
      <h1 class="cart-page__title">Keranjang Belanja</h1>
      <span v-if="cart.items.length" class="cart-page__count">
        {{ cart.totalItems }} item
      </span>
    </div>

    <!-- Empty state -->
    <div v-if="!cart.items.length" class="empty-state">
      <div class="empty-state__icon">🛒</div>
      <p class="empty-state__title">Keranjang masih kosong</p>
      <p class="empty-state__text">Yuk mulai belanja album K-Pop favoritmu!</p>
      <RouterLink to="/" class="btn btn--primary">Belanja Sekarang</RouterLink>
    </div>

    <!-- Cart content -->
    <div v-else class="cart-layout">
      <!-- Items -->
      <div class="cart-items">
        <TransitionGroup name="list">
          <div
            v-for="item in cart.items"
            :key="item.id"
            class="cart-item"
          >
            <RouterLink :to="`/album/${item.id}`">
              <img
                :src="item.image"
                :alt="item.title"
                class="cart-item__img"
              />
            </RouterLink>
            <div class="cart-item__info">
              <p class="cart-item__title">{{ item.title }}</p>
              <p class="cart-item__artist">{{ item.artist }} · {{ item.version }}</p>
              <p class="cart-item__price">
                Rp {{ (item.price * item.qty).toLocaleString("id-ID") }}
              </p>
            </div>
            <div class="cart-item__qty">
              <button
                class="cart-item__qty-btn"
                @click="cart.updateQty(item.id, item.qty - 1)"
              >
                −
              </button>
              <span class="cart-item__qty-value">{{ item.qty }}</span>
              <button
                class="cart-item__qty-btn"
                @click="cart.updateQty(item.id, item.qty + 1)"
              >
                +
              </button>
            </div>
            <button
              class="cart-item__remove"
              @click="cart.removeItem(item.id)"
              title="Hapus item"
            >
              ✕
            </button>
          </div>
        </TransitionGroup>
      </div>

      <!-- Summary -->
      <div class="cart-summary">
        <h3 class="cart-summary__title">Ringkasan Belanja</h3>
        <div class="cart-summary__row">
          <span class="cart-summary__row-label">Subtotal ({{ cart.totalItems }} item)</span>
          <span class="cart-summary__row-value">
            Rp {{ cart.total.toLocaleString("id-ID") }}
          </span>
        </div>
        <div class="cart-summary__row">
          <span class="cart-summary__row-label">Estimasi Ongkir</span>
          <span class="cart-summary__row-value">
            Rp {{ shipping.toLocaleString("id-ID") }}
          </span>
        </div>
        <div class="cart-summary__total">
          <span>Total</span>
          <span class="cart-summary__total-value">
            Rp {{ (cart.total + shipping).toLocaleString("id-ID") }}
          </span>
        </div>
        <RouterLink to="/checkout" class="btn btn--primary btn--lg btn--block">
          Lanjut ke Checkout
        </RouterLink>
      </div>
    </div>
  </div>
</template>
