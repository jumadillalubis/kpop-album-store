import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useCartStore = defineStore("cart", () => {
  const items = ref([]);

  const totalItems = computed(() =>
    items.value.reduce((sum, i) => sum + i.qty, 0),
  );

  const total = computed(() =>
    items.value.reduce((sum, i) => sum + i.price * i.qty, 0),
  );

  function addItem(album, qty = 1) {
    const found = items.value.find((i) => i.id === album.id);
    if (found) {
      found.qty += qty;
    } else {
      items.value.push({ ...album, qty });
    }
  }

  function removeItem(id) {
    items.value = items.value.filter((i) => i.id !== id);
  }

  function updateQty(id, qty) {
    const found = items.value.find((i) => i.id === id);
    if (found) {
      if (qty <= 0) {
        removeItem(id);
      } else {
        found.qty = qty;
      }
    }
  }

  function clearCart() {
    items.value = [];
  }

  return { items, totalItems, total, addItem, removeItem, updateQty, clearCart };
});
