// Fungsi untuk memuat data doa dari JSON
async function loadPrayers() {
    try {
        const response = await fetch('doakristen.json');
        
        if (!response.ok) {
            throw new Error('Gagal memuat data doa');
        }
        
        const prayers = await response.json();
        displayPrayers(prayers);
    } catch (error) {
        console.error('Error:', error);
        showError('Gagal memuat doa-doa. Silakan refresh halaman.');
    }
}

// Fungsi untuk menampilkan error
function showError(message) {
    const container = document.getElementById('prayerContainer');
    container.innerHTML = `<div class="error">${message}</div>`;
}

// Fungsi untuk menampilkan doa-doa
function displayPrayers(prayers) {
    const container = document.getElementById('prayerContainer');
    
    if (!prayers || prayers.length === 0) {
        container.innerHTML = '<div class="error">Tidak ada data doa yang ditemukan.</div>';
        return;
    }
    
    let html = '';
    
    prayers.forEach(prayer => {
        const hasVerse = prayer.verse && prayer.verse_content;
        
        html += `
            <div class="prayer-card" data-id="${prayer.id}">
                <div class="prayer-header" onclick="togglePrayer(${prayer.id})">
                    <div class="prayer-title">${prayer.title}</div>
                    <div class="toggle-icon">+</div>
                </div>
                <div class="prayer-content" id="content-${prayer.id}">
                    ${hasVerse ? `
                        <div class="verse">
                            <strong>${prayer.verse}</strong><br>
                            "${prayer.verse_content}"
                        </div>
                    ` : ''}
                    ${prayer.content}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Fungsi untuk toggle tampilan konten doa
function togglePrayer(prayerId) {
    const content = document.getElementById(`content-${prayerId}`);
    const toggleIcon = content.previousElementSibling.querySelector('.toggle-icon');
    const prayerCard = content.parentElement;
    
    // Toggle class show pada konten
    content.classList.toggle('show');
    
    // Toggle class rotate pada icon
    toggleIcon.classList.toggle('rotate');
    
    // Optional: Smooth scroll ke card yang dibuka
    if (content.classList.contains('show')) {
        prayerCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Fungsi untuk menutup semua doa yang terbuka
function closeAllPrayers() {
    const openContents = document.querySelectorAll('.prayer-content.show');
    const openIcons = document.querySelectorAll('.toggle-icon.rotate');
    
    openContents.forEach(content => {
        content.classList.remove('show');
    });
    
    openIcons.forEach(icon => {
        icon.classList.remove('rotate');
    });
}

// Event listener untuk menutup doa ketika klik di luar
document.addEventListener('click', function(event) {
    if (!event.target.closest('.prayer-card')) {
        closeAllPrayers();
    }
});

// Memuat doa ketika halaman siap
document.addEventListener('DOMContentLoaded', loadPrayers);