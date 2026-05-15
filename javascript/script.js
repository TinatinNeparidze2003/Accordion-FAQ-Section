const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    // 1. ფუნქცია გახსნისთვის
    const openAccordion = () => {
        header.setAttribute('aria-expanded', 'true');
        content.classList.add('active');
    };

    // 2. ფუნქცია დაკეტვისთვის
    const closeAccordion = () => {
        header.setAttribute('aria-expanded', 'false');
        content.classList.remove('active');
    };

    // --- DESKTOP: მაუსის მიტანა/მოცილება ---
    item.addEventListener('mouseenter', openAccordion);
    item.addEventListener('mouseleave', closeAccordion);

    // --- MOBILE: თითის დაჭერა (Click) ---
    header.addEventListener('click', (e) => {
        // ეს ხაზი საჭიროა, რომ ჰოვერმა და კლიკმა ერთმანეთს არ შეუშალონ ხელი
        const isOpen = content.classList.contains('active');
        
        if (isOpen) {
            closeAccordion();
        } else {
            // თუ გინდა, რომ ერთი კითხვის გახსნისას სხვა დაიკეტოს
            accordionItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                    otherItem.querySelector('.accordion-content').classList.remove('active');
                }
            });
            openAccordion();
        }
    });
});