
document.addEventListener('click', function (e) {
    const loginLink = e.target.closest('#login-link');
    if (!loginLink) {
        return;
    }

    const modal = document.getElementById('login-modal');
    if (!modal) {
        return;
    }

    e.preventDefault();
    modal.style.display = 'block';
});

document.addEventListener('click', function (e) {
    const closeBtn = e.target.closest('.close');
    if (!closeBtn) {
        return;
    }

    const modal = closeBtn.closest('.modal') || document.getElementById('login-modal');
    if (modal) {
        modal.style.display = 'none';
    }
});

window.addEventListener('click', function (e) {
    if (!(e.target instanceof Element)) {
        return;
    }

    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const filterSelect = document.getElementById('college-filter');
    const jobCards = document.querySelectorAll('.job-card');

    if (!filterSelect || jobCards.length === 0) {
        return;
    }

    filterSelect.addEventListener('change', function () {
        const selectedCollege = this.value;

        jobCards.forEach(card => {
            const cardCollege = card.getAttribute('data-college');
            card.style.display = selectedCollege === '' || cardCollege === selectedCollege ? 'block' : 'none';
        });
    });
});