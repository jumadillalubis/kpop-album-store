<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "../stores/cartStore";
import { useOrderStore } from "../stores/orderStore";

const router = useRouter();
const cart = useCartStore();
const orderStore = useOrderStore();

// Form
const name = ref("");
const phone = ref("");
const address = ref("");
const city = ref("");
const postalCode = ref("");
const notes = ref("");

// Payment
const paymentMethods = [
  { id: "transfer", label: "Transfer Bank", desc: "BCA, Mandiri, BRI, BNI" },
  { id: "ewallet", label: "E-Wallet", desc: "GoPay, OVO, Dana, ShopeePay" },
  { id: "cod", label: "COD", desc: "Bayar di tempat" },
];
const selectedPayment = ref("transfer");

// Order summary
const shipping = 15000;
const subtotal = computed(() => cart.total);
const grandTotal = computed(() => subtotal.value + shipping);

// Success state
const orderPlaced = ref(false);
const orderId = ref("");
const paymentCode = ref("");

function generateOrderId() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "KP-";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function generatePaymentCode() {
  if (selectedPayment.value === "transfer") {
    return "88888" + Math.floor(10000000 + Math.random() * 90000000).toString();
  } else if (selectedPayment.value === "ewallet") {
    return "08772735157";
  }
  return "";
}

const isFormValid = computed(() =>
  name.value.trim() &&
  phone.value.trim() &&
  address.value.trim() &&
  city.value.trim() &&
  postalCode.value.trim()
);

function placeOrder() {
  if (!isFormValid.value || cart.items.length === 0) return;
  orderId.value = generateOrderId();
  paymentCode.value = generatePaymentCode();
  
  const orderStatus = selectedPayment.value === 'cod' ? 'Dikemas' : 'Menunggu Pembayaran';
  
  orderStore.addOrder({
    id: orderId.value,
    date: new Date().toISOString(),
    status: orderStatus,
    items: JSON.parse(JSON.stringify(cart.items)),
    total: grandTotal.value,
    paymentMethod: selectedPayment.value,
    paymentCode: paymentCode.value
  });

  orderPlaced.value = true;
  cart.clearCart();
}

function goHome() {
  router.push("/");
}
</script>

<template>
  <div class="checkout-page-root">
    <!-- Success Modal -->
    <div v-if="orderPlaced" class="success-overlay" @click.self="goHome">
    <div class="success-modal">
      <div class="success-modal__icon">🎉</div>
      <h2 class="success-modal__title">Pesanan Berhasil!</h2>
      <p class="success-modal__text" style="margin-bottom: 1.5rem;">
        Terima kasih atas pembelianmu. Nomor pesananmu adalah
        <strong style="color: var(--color-pink);">{{ orderId }}</strong>
      </p>

      <!-- Payment Code / Info -->
      <div v-if="selectedPayment !== 'cod'" style="background: var(--color-bg-primary); padding: 1.25rem; border-radius: 16px; margin-bottom: 2rem; text-align: center; border: 1.5px dashed var(--color-border);">
        <p style="font-size: 0.85rem; color: var(--color-text-secondary); margin-bottom: 0.5rem;">
          {{ selectedPayment === 'transfer' ? 'Nomor Virtual Account Bank' : 'Nomor Pembayaran E-Wallet' }}
        </p>
        <p style="font-size: 1.4rem; font-weight: 800; color: var(--color-text-primary); letter-spacing: 2px;">
          {{ paymentCode }}
        </p>
        <p style="font-size: 0.8rem; color: var(--color-danger); margin-top: 0.5rem;">
          Segera lakukan pembayaran sebelum 24 jam
        </p>
      </div>
      
      <div v-else style="background: var(--color-bg-primary); padding: 1.25rem; border-radius: 16px; margin-bottom: 2rem; text-align: center; border: 1.5px dashed var(--color-border);">
        <p style="font-size: 0.9rem; font-weight: 600; color: var(--color-text-primary);">
          Pembayaran COD (Bayar di Tempat)
        </p>
        <p style="font-size: 0.8rem; color: var(--color-text-secondary); margin-top: 0.25rem;">
          Siapkan uang tunai pas saat kurir tiba di alamat tujuan.
        </p>
      </div>

      <button class="btn btn--primary btn--lg btn--block" @click="goHome" style="box-shadow: 0 4px 16px rgba(255, 139, 148, 0.35); background: linear-gradient(135deg, var(--color-pink) 0%, #FF6B9D 100%); color: white; border-radius: 16px;">
        Kembali ke Beranda
      </button>
    </div>
  </div>

  <div v-else-if="cart.items.length === 0 && !orderPlaced">
    <RouterLink to="/" class="back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      Kembali ke Koleksi
    </RouterLink>
    <div class="empty-state">
      <div class="empty-state__icon">🛒</div>
      <p class="empty-state__title">Keranjang kosong</p>
      <p class="empty-state__text">Tambahkan album dulu sebelum checkout.</p>
      <RouterLink to="/" class="btn btn--primary">Belanja Sekarang</RouterLink>
    </div>
  </div>

  <div v-else-if="!orderPlaced">
    <RouterLink to="/cart" class="back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      Kembali ke Keranjang
    </RouterLink>

    <h1 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 2rem;">Checkout</h1>

    <div class="checkout-layout">
      <!-- Left: Forms -->
      <div>
        <!-- Shipping Info -->
        <section class="checkout-section">
          <h2 class="checkout-section__title">
            <span class="checkout-section__title-number">1</span>
            Informasi Pengiriman
          </h2>

          <div class="form-group">
            <label class="form-label" for="checkout-name">Nama Lengkap</label>
            <input
              id="checkout-name"
              v-model="name"
              class="form-input"
              type="text"
              placeholder="Masukkan nama lengkap"
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="checkout-phone">Nomor Telepon</label>
            <input
              id="checkout-phone"
              v-model="phone"
              class="form-input"
              type="tel"
              placeholder="08xxxxxxxxxx"
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="checkout-address">Alamat Lengkap</label>
            <textarea
              id="checkout-address"
              v-model="address"
              class="form-input"
              rows="3"
              placeholder="Jl. Contoh No. 123, RT/RW, Kelurahan"
              style="resize: vertical;"
            ></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="checkout-city">Kota</label>
              <input
                id="checkout-city"
                v-model="city"
                class="form-input"
                type="text"
                placeholder="Nama kota"
              />
            </div>
            <div class="form-group">
              <label class="form-label" for="checkout-postal">Kode Pos</label>
              <input
                id="checkout-postal"
                v-model="postalCode"
                class="form-input"
                type="text"
                placeholder="12345"
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="checkout-notes">Catatan (Opsional)</label>
            <input
              id="checkout-notes"
              v-model="notes"
              class="form-input"
              type="text"
              placeholder="Catatan untuk kurir..."
            />
          </div>
        </section>

        <!-- Payment -->
        <section class="checkout-section">
          <h2 class="checkout-section__title">
            <span class="checkout-section__title-number">2</span>
            Metode Pembayaran
          </h2>
          <div class="payment-options">
            <div
              v-for="method in paymentMethods"
              :key="method.id"
              class="payment-option"
              :class="{ selected: selectedPayment === method.id }"
              @click="selectedPayment = method.id"
            >
              <span class="payment-option__radio"></span>
              <div>
                <p class="payment-option__label">{{ method.label }}</p>
                <p class="payment-option__desc">{{ method.desc }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Right: Summary -->
      <div class="cart-summary">
        <h3 class="cart-summary__title">Ringkasan Pesanan</h3>

        <!-- Items -->
        <div v-for="item in cart.items" :key="item.id" style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
          <img
            :src="item.image"
            :alt="item.title"
            style="width: 48px; height: 48px; border-radius: 10px; object-fit: cover; flex-shrink: 0;"
          />
          <div style="flex: 1; min-width: 0;">
            <p style="font-size: 0.8rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
              {{ item.title }}
            </p>
            <p style="font-size: 0.75rem; color: var(--color-text-muted);">
              x{{ item.qty }}
            </p>
          </div>
          <p style="font-size: 0.8rem; font-weight: 700; color: var(--color-accent); flex-shrink: 0;">
            Rp {{ (item.price * item.qty).toLocaleString("id-ID") }}
          </p>
        </div>

        <div style="border-top: 1px solid var(--color-border); padding-top: 0.75rem; margin-top: 0.5rem;">
          <div class="cart-summary__row">
            <span class="cart-summary__row-label">Subtotal</span>
            <span class="cart-summary__row-value">
              Rp {{ subtotal.toLocaleString("id-ID") }}
            </span>
          </div>
          <div class="cart-summary__row">
            <span class="cart-summary__row-label">Ongkos Kirim</span>
            <span class="cart-summary__row-value">
              Rp {{ shipping.toLocaleString("id-ID") }}
            </span>
          </div>
        </div>

        <div class="cart-summary__total">
          <span>Total</span>
          <span class="cart-summary__total-value">
            Rp {{ grandTotal.toLocaleString("id-ID") }}
          </span>
        </div>

        <button
          class="btn btn--primary btn--lg btn--block"
          :disabled="!isFormValid"
          @click="placeOrder"
          id="place-order-btn"
        >
          🎵 Bayar Sekarang
        </button>

        <p v-if="!isFormValid" style="font-size: 0.75rem; color: var(--color-text-muted); text-align: center; margin-top: 0.75rem;">
          Lengkapi data pengiriman untuk melanjutkan
        </p>
      </div>
    </div>
  </div>
  </div>
</template>
