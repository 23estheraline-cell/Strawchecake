// Toggle Menu Mobile
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.navbar ul');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Alert ketika tombol "Buy Now" ditekan
const buyNowBtn = document.querySelector('.buy-now');
buyNowBtn.addEventListener('click', () => {
    alert('Terima kasih! Silakan pilih produk Anda di bagian Produk 🍓');
});

// Tambah ke Chart
document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Produk telah ditambahkan ke chart 🛒');
    });
});