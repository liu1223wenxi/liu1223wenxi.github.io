'use strict';

// Tab navigation adapted from vCard (codewithsadee, 2022). See LICENSE.
const pages = [...document.querySelectorAll('[data-page]')];
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const profileDetails = document.querySelector('.sidebar-details');
let currentPage;

function showPageForHash() {
  const hash = window.location.hash.slice(1);
  const target = document.getElementById(hash === 'research' ? 'publications' : hash);
  const targetPage = target?.closest('[data-page]');

  // Skip links and other anchors outside the panels leave the current panel open.
  if (target && !targetPage && currentPage) return;

  currentPage = targetPage ?? pages[0];
  for (const page of pages) page.hidden = page !== currentPage;

  for (const link of navigationLinks) {
    if (link.hash === `#${currentPage.id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  if (targetPage && target !== targetPage) {
    target.scrollIntoView({ block: 'start' });
  } else if (targetPage || !target) {
    window.scrollTo(0, 0);
  }
}

if (window.matchMedia('(max-width: 56rem)').matches) profileDetails.open = false;
window.addEventListener('hashchange', showPageForHash);
showPageForHash();
