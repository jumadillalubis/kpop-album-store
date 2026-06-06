import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/homeview.vue";

const routes = [
  { path: "/", component: HomeView },
  {
    path: "/album/:id",
    component: () => import("../views/AlbumDetailView.vue"),
  },
  { path: "/cart", component: () => import("../views/cartview.vue") },
  { path: "/checkout", component: () => import("../views/CheckoutView.vue") },
  { path: "/orders", component: () => import("../views/OrdersView.vue") },
];

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});
