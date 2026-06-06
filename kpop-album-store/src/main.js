import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router"; // <-- Pastikan ini di-import
import "./style.css";

const app = createApp(App);

app.use(createPinia()); // <-- Cek apakah ini sudah dipasang
app.use(router);
app.mount("#app");
