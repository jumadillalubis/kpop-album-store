<script setup>
import Navbar from "./components/Navbar.vue";
</script>

<template>
  <div class="app-layout">
    <Navbar />
    <main class="app-main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <footer class="footer">
      <p>&copy; 2026 KPop Store. All rights reserved. <span class="footer__bottom-heart">❤</span></p>
    </footer>
  </div>
</template>
