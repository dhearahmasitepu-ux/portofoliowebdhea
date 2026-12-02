document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. FITUR FILTER KARYA BERDASARKAN JENIS
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    // Hitung jumlah karya otomatis untuk setiap tombol kategori
    filterButtons.forEach(button => {
        const category = button.getAttribute('data-filter');
        const countBadge = button.querySelector('.count');
        if (countBadge) {
            if (category === 'all') {
                countBadge.textContent = projectCards.length;
            } else {
                const matchingCards = Array.from(projectCards).filter(
                    card => card.getAttribute('data-category') === category
                );
                countBadge.textContent = matchingCards.length;
            }
        }
    });

    // Event klik tombol filter
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const selectedCategory = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // ==========================================
    // 2. FITUR SALIN KONTAK (GITHUB, IG, WA)
    // ==========================================
    const copyButtons = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast');
    let toastTimeout;

    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const icon = btn.querySelector('i');
                icon.classList.remove('fa-regular', 'fa-copy');
                icon.classList.add('fa-solid', 'fa-check');

                toast.textContent = `Tersalin: ${textToCopy}`;
                toast.classList.add('show');

                clearTimeout(toastTimeout);
                toastTimeout = setTimeout(() => {
                    toast.classList.remove('show');
                    icon.classList.remove('fa-solid', 'fa-check');
                    icon.classList.add('fa-regular', 'fa-copy');
                }, 2200);
            });
        });
    });
});