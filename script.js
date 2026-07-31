// Fungsi Verifikasi Password
function checkPassword() {
    const pass = document.getElementById('pass-input').value;
    const errorMsg = document.getElementById('error-msg');
    
    if (pass === '1234') {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
    } else {
        errorMsg.style.display = 'block';
    }
}

// Fungsi Menampilkan Menu Poin Portfolio
function showInfo(id) {
    const boxes = document.querySelectorAll('.info-box');
    boxes.forEach(box => box.style.display = 'none');
    
    const selectedBox = document.getElementById('info-' + id);
    if (selectedBox) {
        selectedBox.style.display = 'block';
    }
}

// Fungsi Modal Kegiatan
function openModal(title, desc) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-desc').innerText = desc;
    document.getElementById('modal-kegiatan').style.display = 'flex';
}

function closeModalDirect() {
    document.getElementById('modal-kegiatan').style.display = 'none';
}

function closeModal(event) {
    if (event.target.id === 'modal-kegiatan') {
        document.getElementById('modal-kegiatan').style.display = 'none';
    }
}

// Fungsi Hati Mengambang Berwarna Biru
function spawnHeart(event) {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '💙';
    
    // Posisi kemunculan berdasarkan klik tombol
    const rect = event.target.getBoundingClientRect();
    heart.style.left = (rect.left + rect.width / 2) + 'px';
    heart.style.top = rect.top + 'px';
    
    document.body.appendChild(heart);

    // Hapus elemen setelah animasi selesai (2 detik)
    setTimeout(() => {
        heart.remove();
    }, 2000);
}