<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useCartStore } from "../stores/cartStore";

const cart = useCartStore();
const scrolled = ref(false);

function onScroll() {
  scrolled.value = window.scrollY > 10;
}

onMounted(() => window.addEventListener("scroll", onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <nav class="navbar" :class="{ scrolled }">
    <RouterLink to="/" class="navbar__brand">
      <span>✦</span>
      <span>KPop Store</span>
    </RouterLink>

    <div class="navbar__links">
      <RouterLink to="/" class="navbar__link">Home</RouterLink>
      <RouterLink to="/orders" class="navbar__link">Pesanan</RouterLink>
      <RouterLink to="/cart" class="navbar__cart-btn">
        🛒 Keranjang
        <span v-if="cart.totalItems > 0" class="navbar__badge">
          {{ cart.totalItems }}
        </span>
      </RouterLink>
    </div>
  </nav>
</template>
