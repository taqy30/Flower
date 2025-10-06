// Mendapatkan elemen
const clickBtn = document.getElementById('clickBtn');
const flowerContainer = document.getElementById('flowerContainer');

// Event listener untuk tombol
clickBtn.addEventListener('click', function() {
    // Sembunyikan tombol dengan animasi
    clickBtn.classList.add('hide');
    
    // Tampilkan bunga setelah tombol menghilang
    setTimeout(() => {
        clickBtn.style.display = 'none';
        flowerContainer.classList.remove('hidden');
        flowerContainer.classList.add('show');
    }, 600);
});

// Tambahkan efek parallax ringan saat mouse bergerak
document.addEventListener('mousemove', (e) => {
    const flowers = document.querySelectorAll('.mural-flower');
    const message = document.querySelector('.message');
    const stars = document.querySelectorAll('.star');
    
    if (flowerContainer.classList.contains('show')) {
        const moveX = (e.clientX - window.innerWidth / 2) / 100;
        const moveY = (e.clientY - window.innerHeight / 2) / 100;
        
        // Efek parallax untuk setiap bunga dengan kecepatan berbeda
        flowers.forEach((flower, index) => {
            const speed = 1 + (index * 0.3);
            const currentTransform = flower.style.transform || '';
            
            // Ambil scale dan position dari transform yang sudah ada
            flower.style.transform = currentTransform.replace(/translate\([^)]+\)/, '') + 
                                     ` translate(${moveX * speed}px, ${moveY * speed}px)`;
        });
        
        // Efek parallax untuk pesan
        if (message) {
            const messageTransform = window.getComputedStyle(message).transform;
            if (messageTransform !== 'none') {
                message.style.transform = `translate(calc(-50% + ${moveX * 0.5}px), calc(-50% + ${moveY * 0.5}px)) scale(1)`;
            }
        }
        
        // Efek parallax untuk bintang
        stars.forEach((star, index) => {
            const speed = 0.5 + (index * 0.1);
            star.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
        });
    }
});
