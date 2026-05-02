document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const envelope = document.getElementById('envelope');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let isPlaying = false;

    // Mektuba tıklama olayı
    envelopeWrapper.addEventListener('click', () => {
        // Mektubu açma animasyonu
        envelope.classList.add('open');
        
        // Müziği başlat
        bgMusic.currentTime = 207; // 3 dakika 27 saniye (3*60 + 27 = 207)
        bgMusic.play().then(() => {
            isPlaying = true;
            musicToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
        }).catch(error => {
            console.log("Müzik çalınamadı:", error);
        });

        // Kısa bir gecikmeden sonra ana içeriği göster
        setTimeout(() => {
            envelopeWrapper.style.transition = 'opacity 1s ease, transform 1s ease';
            envelopeWrapper.style.opacity = '0';
            envelopeWrapper.style.transform = 'scale(0.5)';
            
            setTimeout(() => {
                envelopeWrapper.classList.add('hidden');
                mainContent.classList.remove('hidden');
                document.body.style.overflow = 'auto';
                document.body.style.alignItems = 'flex-start';
                createHearts();
                createRain();
            }, 1000);
        }, 1200);
    });

    // Müzik aç/kapat
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else {
            bgMusic.play();
            musicToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
        isPlaying = !isPlaying;
    });

    // Yağmur efekti oluşturma
    function createRain() {
        const rainContainer = document.getElementById('rain-container');
        const dropCount = 100;

        for (let i = 0; i < dropCount; i++) {
            const drop = document.createElement('div');
            drop.classList.add('raindrop');
            
            const startPos = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = Math.random() * 2 + 1;
            const opacity = Math.random() * 0.5 + 0.2;

            drop.style.left = startPos + '%';
            drop.style.animationDelay = delay + 's';
            drop.style.animationDuration = duration + 's';
            drop.style.opacity = opacity;

            rainContainer.appendChild(drop);
        }
    }

    // Uçan kalpler oluşturma
    function createHearts() {
        const heartsContainer = document.querySelector('.floating-hearts');
        setInterval(() => {
            const heart = document.createElement('i');
            heart.classList.add('fas', 'fa-heart', 'falling-heart');
            
            const startPos = Math.random() * window.innerWidth;
            const size = Math.random() * 15 + 10 + 'px';
            const duration = Math.random() * 4 + 4 + 's';
            const opacity = Math.random() * 0.6 + 0.4;

            heart.style.left = startPos + 'px';
            heart.style.fontSize = size;
            heart.style.animationDuration = duration;
            heart.style.opacity = opacity;

            heartsContainer.appendChild(heart);

            // Animasyon bitince temizle
            setTimeout(() => {
                heart.remove();
            }, 6000);
        }, 300);
    }
});
