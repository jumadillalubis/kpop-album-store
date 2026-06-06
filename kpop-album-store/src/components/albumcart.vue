<script setup>
import { useCartStore } from "../stores/cartStore";
import { ref } from "vue";

const props = defineProps(["album"]);
const cart = useCartStore();

const showToast = ref(false);

function handleAdd() {
  cart.addItem(props.album);
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 1800);
}
</script>

<template>
  <div class="album-card">
    <RouterLink :to="`/album/${album.id}`">
      <div class="album-card__img-wrap">
        <img
          :src="album.image"
          :alt="`${album.title} - ${album.artist}`"
          class="album-card__img"
          loading="lazy"
        />
        <span class="album-card__version">{{ album.version }}</span>
      </div>
    </RouterLink>
    <div class="album-card__body">
      <span class="album-card__artist">{{ album.artist }}</span>
      <RouterLink :to="`/album/${album.id}`" class="album-card__title">
        {{ album.title }}
      </RouterLink>
      <div class="album-card__footer">
        <span class="album-card__price">
          Rp {{ album.price.toLocaleString("id-ID") }}
        </span>
        <button
          class="album-card__add-btn"
          @click.stop="handleAdd"
          :title="`Tambah ${album.title} ke keranjang`"
        >
          +
        </button>
      </div>
    </div>

    <!-- Toast -->
    <Teleport to="body">
      <div class="toast" :class="{ show: showToast }">
        ✓ {{ album.title }} ditambahkan ke keranjang
      </div>
    </Teleport>
  </div>
</template>
