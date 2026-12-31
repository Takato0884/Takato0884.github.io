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

    // Filter publications by type, author role and year
    const filters = document.querySelector('.pub-filters');
    const papers = [...document.querySelectorAll('.pub-list .entry')];
    papers.forEach(paper => {
        paper.dataset.year = paper.querySelector('.entry-date').textContent.trim();
    });
    const yearRow = filters.querySelector('[data-filter="year"]');
    [...new Set(papers.map(paper => paper.dataset.year))].sort().reverse().forEach(year => {
        const button = yearRow.querySelector('.filter-btn').cloneNode();
        button.dataset.value = button.textContent = year;
        button.setAttribute('aria-pressed', 'false');
        yearRow.append(button);
    });
    const selected = { type: '', role: '', year: '' }; // '' means "all"
    const applyFilters = () => {
        let shown = 0;
        papers.forEach(paper => {
            paper.hidden = Object.entries(selected).some(([key, value]) => value && paper.dataset[key] !== value);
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
        const row = button.closest('.filter-row');
        selected[row.dataset.filter] = button.dataset.value;
        row.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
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
