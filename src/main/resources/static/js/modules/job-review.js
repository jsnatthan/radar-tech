export function initJobReview() {
    const review = document.querySelector('[data-job-check]');
    if (!review) return;

    const key = 'radartech-job-check:' + review.dataset.jobCheck;
    const checks = [...review.querySelectorAll('input[type="checkbox"]')];
    const status = review.querySelector('[data-review-count]');

    function updateStatus() {
        const count = checks.filter(check => check.checked).length;
        status.textContent = count === checks.length
            ? 'Revisão concluída.'
            : count + ' de ' + checks.length + ' itens revisados.';
    }

    try {
        const saved = JSON.parse(sessionStorage.getItem(key) || '[]');
        if (Array.isArray(saved)) {
            for (const check of checks) check.checked = saved.includes(check.value);
        }
    } catch {
        // A revisão continua disponível sem armazenamento.
    }
    updateStatus();

    review.addEventListener('change', () => {
        updateStatus();
        const selected = checks.filter(check => check.checked).map(check => check.value);
        try {
            sessionStorage.setItem(key, JSON.stringify(selected));
        } catch {
            // As escolhas ainda ficam visíveis na página atual.
        }
    });
}
