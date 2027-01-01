/*!
* Start Bootstrap - Resume v7.0.6 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Highlight the nav link of the section currently in view
    const navLinks = [...document.querySelectorAll('#mainNav .nav-link')];
    const sections = navLinks.map(link => document.querySelector(link.hash));
    const updateActiveLink = () => {
        const atBottom = window.scrollY > 0 &&
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        let current = 0;
        sections.forEach((section, i) => {
            if (section.getBoundingClientRect().top <= window.innerHeight * 0.3) current = i;
        });
        // The last section may be too short to ever reach the top
        if (atBottom) current = sections.length - 1;
        navLinks.forEach((link, i) => link.classList.toggle('active', i === current));
    };
    window.addEventListener('scroll', updateActiveLink, { passive: true });
    window.addEventListener('resize', updateActiveLink);
    updateActiveLink();

    // Switch between night mode (default) and light mode, and remember the choice
    document.querySelector('.theme-toggle').addEventListener('click', () => {
        const root = document.documentElement;
        const light = root.dataset.theme !== 'light';
        if (light) root.dataset.theme = 'light';
        else delete root.dataset.theme;
        try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) { /* storage blocked */ }
    });

    // Filter publications by type and author role; each button turns its papers on or off
    const filters = document.querySelector('.pub-filters');
    const filterRows = [...filters.querySelectorAll('.filter-row')];
    const papers = [...document.querySelectorAll('.pub-list .entry')];
    const applyFilters = () => {
        const on = filterRows.map(row => ({
            key: row.dataset.filter,
            values: [...row.querySelectorAll('[aria-pressed="true"]')].map(button => button.dataset.value)
        }));
        let shown = 0;
        papers.forEach(paper => {
            paper.hidden = !on.every(({ key, values }) => values.includes(paper.dataset[key]));
            if (!paper.hidden) shown++;
        });
        const count = filters.querySelector('.filter-count');
        count.textContent = count.dataset.template.replace('{n}', shown).replace('{total}', papers.length);
        document.querySelector('.pub-empty').hidden = shown > 0;
        updateActiveLink();
    };
    filters.addEventListener('click', event => {
        const button = event.target.closest('.filter-btn');
        if (!button) return;
        button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
        applyFilters();
    });
    applyFilters();
    filters.hidden = false;

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});
