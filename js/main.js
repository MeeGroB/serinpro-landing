(function () {
    // Evita doble inyección si se recarga el script
    if (window.__serinproMobileMenuInjected) return;
    window.__serinproMobileMenuInjected = true;

    const menuBtn = document.querySelector('button.md\\:hidden') || document.querySelector('header nav button:last-of-type');
    if (!menuBtn) return;

    const menuSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-gray-300"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>`;
    const closeSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-gray-300"><line x1="18" x2="6" y1="6" y2="18"></line><line x1="6" x2="18" y1="6" y2="18"></line></svg>`;

    // Replace initial icon (in case markup changes)
    menuBtn.innerHTML = menuSVG;
    menuBtn.setAttribute('aria-expanded', 'false');

    // Overlay
    const overlay = document.createElement('div');
    overlay.id = 'mobile-menu-overlay';
    overlay.style.cssText = [
        'position:fixed',
        'inset:0',
        'background:rgba(0,0,0,0.45)',
        'opacity:0',
        'visibility:hidden',
        'transition:opacity .32s ease, visibility .32s',
        'z-index:48'
    ].join(';');

    // Menu panel
    const panel = document.createElement('aside');
    panel.id = 'mobile-menu-panel';
    panel.style.cssText = [
        'position:fixed',
        'top:0',
        'left:-100%',
        'height:100vh',
        'width:100vw',
        'max-width:480px',
        'background:#0f172a', // same as bg-gray-900
        'color:#fff',
        'z-index:50',
        'padding:1rem',
        'box-shadow:0 20px 40px rgba(2,6,23,0.6)',
        'transition:left .45s cubic-bezier(.2,.8,.2,1), transform .45s cubic-bezier(.2,.8,.2,1)',
        'display:flex',
        'flex-direction:column',
        'gap:1rem',
        'overflow-y:auto'
    ].join(';');

    // Close button area and content (simple structure, puedes adaptar)
    panel.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:.6rem">
                <img src="./img/LogoSerinpro.png" alt="Logo" style="height:36px;">
                <div style="line-height:1">
                    <div style="font-weight:800">Serinpro</div>
                    <div style="font-size:.8rem;color:#cbd5e1">Soluciones tecnológicas</div>
                </div>
            </div>
            <button id="mobile-menu-close" aria-label="Cerrar menú" style="background:transparent;border:0;padding:.25rem;display:flex;align-items:center;justify-content:center;cursor:pointer;">
                ${closeSVG}
            </button>
        </div>

        <nav aria-label="Menú principal" style="display:flex;flex-direction:column;gap:2rem;margin-top:1rem;text-align:center;">
            <a href="index.html#servicios" style="color:#e2e8f0;font-weight:700;text-transform:uppercase;padding:.6rem 0;">Servicios</a>
            <a href="index.html#productos" style="color:#e2e8f0;font-weight:700;text-transform:uppercase;padding:.6rem 0;">Productos</a>
            <a href="index.html#tecnologias" style="color:#e2e8f0;font-weight:700;text-transform:uppercase;padding:.6rem 0;">Tecnologías</a>
            <a href="index.html#contratos" style="color:#e2e8f0;font-weight:700;text-transform:uppercase;padding:.6rem 0;">Contratos</a>
        </nav>

        <div style="margin-top:auto; margin-bottom:2rem;">
            <a href="https://wa.me/34607749144?&text=Hola%2C+estoy+interesado+en+los+servicios+de+Serinpro&type=phone_number&app_absent=0" target="_blank" style="display:inline-flex;align-items:center;gap:.5rem;background:linear-gradient(90deg,#dc2626,#b91c1c);color:white;padding:.8rem 1rem;border-radius:.6rem;font-weight:700;text-transform:uppercase; width:100%; justify-content:center;">Contactar</a>
        </div>
    `;

    // Attach elements
    document.body.appendChild(overlay);
    document.body.appendChild(panel);

    const closeBtn = panel.querySelector('#mobile-menu-close');

    let open = false;
    function openMenu() {
        overlay.style.visibility = 'visible';
        overlay.style.opacity = '1';
        // center the panel horizontally (left:50% and translateX(-50%))
        panel.style.left = '50%';
        panel.style.transform = 'translateX(-50%)';
        menuBtn.innerHTML = closeSVG;
        menuBtn.setAttribute('aria-expanded', 'true');
        open = true;
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';
        panel.style.left = '-100%';
        panel.style.transform = 'translateX(0)';
        menuBtn.innerHTML = menuSVG;
        menuBtn.setAttribute('aria-expanded', 'false');
        open = false;
        document.body.style.overflow = '';
    }

    // Toggle handler
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        open ? closeMenu() : openMenu();
    });

    // Close controls
    overlay.addEventListener('click', closeMenu);
    closeBtn.addEventListener('click', closeMenu);
    document.addEventListener('keydown', (e) => {
        if (!open) return;
        if (e.key === 'Escape') closeMenu();
    });

    // Close when navigation link clicked (optional)
    panel.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Optional: close on resize to large screens
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && open) closeMenu();
    });
})();


