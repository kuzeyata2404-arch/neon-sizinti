const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let player = { x: canvas.width/2, y: canvas.height/2, hp: 100, score: 0 };
let enemies = [];
let projectiles = [];

// Hareket ve Ateş Etme
window.addEventListener('mousemove', (e) => {
    player.x = e.clientX;
    player.y = e.clientY;
});

window.addEventListener('click', () => {
    // Fare tıklandığında 360 derece mermi atma denemesi (Gelişmiş)
    for(let i=0; i<8; i++) {
        const angle = (Math.PI * 2 / 8) * i;
        projectiles.push({ x: player.x, y: player.y, vx: Math.cos(angle)*5, vy: Math.sin(angle)*5 });
    }
});

function spawnWave() {
    for(let i=0; i<5; i++) {
        enemies.push({
            x: Math.random() * canvas.width,
            y: -50,
            speed: 1 + Math.random() * 2
        });
    }
}

setInterval(spawnWave, 3000); // 3 saniyede bir yeni dalga

function gameLoop() {
    ctx.fillStyle = 'rgba(0, 20, 0, 0.1)'; // Yeşilimsi sızıntı izi
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Oyuncuyu çiz
    ctx.fillStyle = '#0f0';
    ctx.fillRect(player.x - 10, player.y - 10, 20, 20);

    // Düşmanları güncelle
    enemies.forEach((en, index) => {
        en.y += en.speed;
        ctx.fillStyle = '#f00';
        ctx.beginPath();
        ctx.arc(en.x, en.y, 10, 0, Math.PI*2);
        ctx.fill();

        // Çarpışma: Düşman aşağı geçerse HP düşer
        if(en.y > canvas.height) {
            enemies.splice(index, 1);
            player.hp -= 5;
            document.getElementById('health').innerText = player.hp;
        }
    });

    // Mermileri güncelle
    projectiles.forEach((p, index) => {
        p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = '#ff0';
        ctx.fillRect(p.x, p.y, 4, 4);
    });

    if(player.hp > 0) requestAnimationFrame(gameLoop);
    else alert("SİSTEM ÇÖKTÜ!");
}

gameLoop();
