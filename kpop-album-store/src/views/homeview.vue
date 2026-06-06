<script setup>
import { ref, computed } from "vue";
import { albums } from "../data/album.js";
import AlbumCard from "../components/albumcart.vue";

const search = ref("");
const filtered = computed(() =>
  albums.filter(
    (a) =>
      a.title.toLowerCase().includes(search.value.toLowerCase()) ||
      a.artist.toLowerCase().includes(search.value.toLowerCase()),
  ),
);
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <h1 class="hero__title">Koleksi Album K-Pop</h1>
      <p class="hero__subtitle">
        Temukan dan koleksi album favoritmu dari idol Korea terpopuler.
      </p>
    </section>

    <!-- Search -->
    <div class="search-bar">
      <span class="search-bar__icon">🔍</span>
      <input
        v-model="search"
        type="search"
        placeholder="Cari album atau artis..."
        class="search-bar__input"
        id="search-album"
      />
    </div>

    <!-- Grid -->
    <div class="album-grid">
      <AlbumCard v-for="album in filtered" :key="album.id" :album="album" />
    </div>

    <!-- Empty search -->
    <div v-if="filtered.length === 0 && search" class="empty-state">
      <div class="empty-state__icon">🔍</div>
      <p class="empty-state__title">Album tidak ditemukan</p>
      <p class="empty-state__text">Coba kata kunci lain untuk menemukan album favoritmu.</p>
    </div>
  </div>
</template>
