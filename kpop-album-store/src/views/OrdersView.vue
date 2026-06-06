<script setup>
import { useOrderStore } from "../stores/orderStore";

const orderStore = useOrderStore();

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    year: "numeric", 
    month: "long", 
    day: "numeric", 
    hour: "2-digit", 
    minute: "2-digit"
  });
}

function getStatusColor(status) {
  switch(status) {
    case 'Menunggu Pembayaran': return '#ff8b94'; // Warm Pink / var(--color-pink)
    case 'Dikemas': return '#b3c5ff'; // Soft Serenity Blue / var(--color-secondary)
    case 'Dikirim': return '#3d2c4d'; // Deep Berry / var(--color-text-primary)
    case 'Selesai': return '#10b981'; // Green
    default: return '#a39baf'; // Muted
  }
}
</script>

<template>
  <div class="orders-page" style="padding-top: 1rem;">
    <RouterLink to="/" class="back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      Kembali ke Beranda
    </RouterLink>

    <h1 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 2rem;">Pesanan Saya</h1>
    
    <div v-if="orderStore.orders.length === 0" class="empty-state">
      <div class="empty-state__icon">📦</div>
      <p class="empty-state__title">Belum ada pesanan</p>
      <p class="empty-state__text">Kamu belum pernah melakukan pemesanan.</p>
      <RouterLink to="/" class="btn btn--primary">Belanja Sekarang</RouterLink>
    </div>
    
    <div v-else class="orders-list" style="display: flex; flex-direction: column; gap: 1.5rem;">
      <div 
        v-for="order in orderStore.orders.slice().reverse()" 
        :key="order.id" 
        style="background: var(--color-bg-card); border: 1px solid var(--color-border); border-radius: 20px; padding: 1.5rem; box-shadow: 0 4px 16px rgba(61,44,77,0.03);"
      >
        <!-- Header: Order ID, Date, Status -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px dashed var(--color-border); padding-bottom: 1rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
          <div>
            <span style="font-weight: 800; color: var(--color-text-primary); margin-right: 0.5rem; font-size: 1.1rem;">{{ order.id }}</span>
            <span style="font-size: 0.8rem; color: var(--color-text-muted);">{{ formatDate(order.date) }}</span>
          </div>
          <span 
            :style="{ 
              background: getStatusColor(order.status), 
              color: 'white', 
              padding: '0.35rem 0.85rem', 
              borderRadius: '9999px', 
              fontSize: '0.75rem', 
              fontWeight: '700',
              letterSpacing: '0.02em'
            }"
          >
            {{ order.status }}
          </span>
        </div>
        
        <!-- Items List -->
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <div v-for="item in order.items" :key="item.id" style="display: flex; align-items: center; gap: 1rem;">
            <img :src="item.image" :alt="item.title" style="width: 56px; height: 56px; border-radius: 12px; object-fit: cover; border: 1px solid var(--color-border);" />
            <div style="flex: 1; min-width: 0;">
              <p style="font-size: 0.9rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ item.title }}</p>
              <p style="font-size: 0.75rem; color: var(--color-text-muted);">{{ item.artist }} · {{ item.version }}</p>
            </div>
            <div style="font-size: 0.85rem; font-weight: 600; text-align: right; flex-shrink: 0;">
              <p style="color: var(--color-text-secondary); font-size: 0.8rem;">{{ item.qty }}x</p>
              <p style="color: var(--color-pink);">Rp {{ (item.price * item.qty).toLocaleString('id-ID') }}</p>
            </div>
          </div>
        </div>
        
        <!-- Footer: Total & Payment Code -->
        <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid var(--color-border); padding-top: 1.25rem; margin-top: 1.25rem; flex-wrap: wrap; gap: 1rem;">
          <div v-if="order.status === 'Menunggu Pembayaran' && order.paymentMethod !== 'cod'" style="background: var(--color-bg-primary); padding: 0.75rem 1.25rem; border-radius: 12px; border: 1px dashed var(--color-pink);">
            <p style="font-size: 0.75rem; color: var(--color-text-secondary); margin-bottom: 0.25rem;">Kode Pembayaran ({{ order.paymentMethod === 'transfer' ? 'VA Bank' : 'E-Wallet' }}):</p>
            <p style="font-weight: 800; font-size: 1.1rem; color: var(--color-text-primary); letter-spacing: 1px;">{{ order.paymentCode }}</p>
          </div>
          <div v-else-if="order.paymentMethod === 'cod'" style="background: var(--color-bg-primary); padding: 0.75rem 1.25rem; border-radius: 12px; border: 1px dashed var(--color-border);">
            <p style="font-size: 0.8rem; font-weight: 600; color: var(--color-text-primary);">Metode COD (Bayar di Tempat)</p>
          </div>
          <div v-else></div>
          
          <div style="text-align: right; flex-grow: 1;">
            <p style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem;">Total Belanja</p>
            <p style="font-weight: 800; font-size: 1.25rem; color: var(--color-text-primary);">Rp {{ order.total.toLocaleString('id-ID') }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
