import { defineStore } from "pinia";
import { ref } from "vue";

export const useOrderStore = defineStore("orders", () => {
  const orders = ref(JSON.parse(localStorage.getItem("kpop_orders") || "[]"));

  function addOrder(order) {
    orders.value.push(order);
    localStorage.setItem("kpop_orders", JSON.stringify(orders.value));
  }

  return { orders, addOrder };
});
