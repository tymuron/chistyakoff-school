import './style.css';
import { initRouter, parseRoute } from './utils/router.js';
import { renderLanding } from './pages/landing.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderLesson, initLessonEvents } from './pages/lesson.js';
import { weeks, months } from './data/curriculum.js';
import { isWeekComplete, getOverallProgress } from './utils/progress.js';

const app = document.getElementById('app');

let currentRoute = null;

function renderSidebar(route) {
  const parsed = parseRoute(route);
  const showSidebar = parsed.page === 'dashboard' || parsed.page === 'lesson';
  if (!showSidebar) return '';

  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <a href="#/" class="sidebar-logo">
          <img src="/logo.png" alt="Chistyakoff School Crest" class="logo-image" style="width: 32px; height: 32px; object-fit: contain;">
          <span class="logo-text">Chistyakoff</span>
        </a>
        <button class="sidebar-close" id="sidebar-close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <nav class="sidebar-nav">
        <a href="#/dashboard" class="sidebar-link ${parsed.page === 'dashboard' ? 'active' : ''}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          Dashboard
        </a>
        ${months.map((month, mi) => `
          <div class="sidebar-group">
            <div class="sidebar-group-title">
              <span>${month.icon}</span> Month ${mi + 1}: ${month.title}
            </div>
            ${month.weeks.map(wNum => {
    const week = weeks.find(w => w.week === wNum);
    const complete = isWeekComplete(wNum);
    const isActive = parsed.page === 'lesson' && parsed.week === wNum;
    return `
                <a href="#/week/${wNum}" class="sidebar-week-link ${isActive ? 'active' : ''} ${complete ? 'complete' : ''}">
                  <span class="sidebar-week-status">
                    ${complete ? '✓' : wNum}
                  </span>
                  <span class="sidebar-week-title">${week.title}</span>
                </a>
              `;
  }).join('')}
          </div>
        `).join('')}
      </nav>
      <div class="sidebar-footer">
        <div class="sidebar-progress">
          <div class="sidebar-progress-bar">
            <div class="sidebar-progress-fill" style="width: ${getOverallProgress()}%"></div>
          </div>
          <span class="sidebar-progress-text">${getOverallProgress()}% complete</span>
        </div>
      </div>
    </aside>
  `;
}

function render(route) {
  const parsed = parseRoute(route);
  const hasSidebar = parsed.page === 'dashboard' || parsed.page === 'lesson';

  let pageContent = '';
  switch (parsed.page) {
    case 'landing':
      pageContent = renderLanding();
      break;
    case 'dashboard':
      pageContent = renderDashboard();
      break;
    case 'lesson':
      pageContent = renderLesson(parsed.week);
      break;
  }

  app.innerHTML = `
    ${hasSidebar ? `
      <div class="app-layout">
        ${renderSidebar(route)}
        <main class="main-content" id="main-content">
          <button class="mobile-menu-btn" id="mobile-menu-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          ${pageContent}
        </main>
      </div>
    ` : pageContent}
  `;

  // Scroll to top on route change
  window.scrollTo(0, 0);
  const mainContent = document.getElementById('main-content');
  if (mainContent) mainContent.scrollTop = 0;

  // Init page-specific events
  if (parsed.page === 'lesson') {
    initLessonEvents(app, () => render(route));
  }

  // Mobile sidebar toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const sidebar = document.getElementById('sidebar');
  const closeBtn = document.getElementById('sidebar-close');

  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }
  if (closeBtn && sidebar) {
    closeBtn.addEventListener('click', () => {
      sidebar.classList.remove('open');
    });
  }

  // Animate elements on load
  requestAnimationFrame(() => {
    const animElements = app.querySelectorAll('.month-card, .stat-card, .expert-card, .week-card, .timeline-month');
    animElements.forEach((el, i) => {
      el.style.animationDelay = `${i * 0.05}s`;
      el.classList.add('animate-in');
    });
  });
}

initRouter((route) => {
  currentRoute = route;
  render(route);
});
