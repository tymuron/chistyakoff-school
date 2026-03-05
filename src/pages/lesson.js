import { weeks, months } from '../data/curriculum.js';
import { isWeekComplete, toggleWeekComplete } from '../utils/progress.js';

export function renderLesson(weekNum) {
    const week = weeks.find(w => w.week === weekNum);
    if (!week) {
        return `<div class="lesson-page"><h1>Week not found</h1><a href="#/dashboard">← Back to Dashboard</a></div>`;
    }

    const month = months.find(m => m.id === week.month);
    const complete = isWeekComplete(weekNum);
    const prevWeek = weekNum > 1 ? weekNum - 1 : null;
    const nextWeek = weekNum < 12 ? weekNum + 1 : null;

    return `
    <div class="lesson-page">
      <div class="lesson-topbar">
        <a href="#/dashboard" class="back-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          Dashboard
        </a>
        <div class="lesson-topbar-info">
          <span class="lesson-month-badge" style="--accent: ${month.color}">
            ${month.icon} ${month.title}
          </span>
        </div>
      </div>

      <header class="lesson-header" style="--accent: ${month.color}">
        <div class="lesson-header-content">
          <div class="lesson-week-badge">Week ${weekNum} of 12</div>
          <h1 class="lesson-title">${week.title}</h1>
          <p class="lesson-goal">${week.goal}</p>
          <div class="lesson-concepts">
            ${week.keyConcepts.map(c => `<span class="concept-chip">${c}</span>`).join('')}
          </div>
        </div>
      </header>

      <div class="lesson-content">
        <!-- Videos Section -->
        <section class="lesson-section">
          <div class="section-header">
            <h2 class="section-title-sm">
              <span class="section-icon">🎥</span> Video Lessons
            </h2>
            <span class="section-count">${week.videos.length} videos</span>
          </div>
          <div class="videos-grid">
            ${week.videos.map(video => `
              <div class="video-card">
                <div class="video-embed">
                  <iframe 
                    src="https://www.youtube.com/embed/${video.embedId}" 
                    title="${video.title}"
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <div class="video-info">
                  <h3 class="video-title">${video.title}</h3>
                  <div class="video-meta">
                    <span class="video-speaker">${video.speaker}</span>
                    <span class="video-dot">·</span>
                    <span class="video-source">${video.source}</span>
                    <span class="video-dot">·</span>
                    <span class="video-duration">${video.duration}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Readings Section -->
        <section class="lesson-section">
          <div class="section-header">
            <h2 class="section-title-sm">
              <span class="section-icon">📖</span> Required Reading
            </h2>
            <span class="section-count">${week.readings.length} articles</span>
          </div>
          <div class="readings-list">
            ${week.readings.map(reading => `
              <a href="${reading.url}" target="_blank" rel="noopener noreferrer" class="reading-card">
                <div class="reading-info">
                  <h3 class="reading-title">${reading.title}</h3>
                  <span class="reading-author">by ${reading.author}</span>
                </div>
                <svg class="external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            `).join('')}
          </div>
        </section>

        <!-- Assignment Section -->
        <section class="lesson-section">
          <div class="section-header">
            <h2 class="section-title-sm">
              <span class="section-icon">✍️</span> Weekly Assignment
            </h2>
          </div>
          <div class="assignment-card">
            <h3 class="assignment-title">${week.assignment.title}</h3>
            <p class="assignment-desc">${week.assignment.description}</p>
          </div>
        </section>

        <!-- Complete Button -->
        <div class="lesson-actions">
          <button class="btn ${complete ? 'btn-complete' : 'btn-primary'} btn-lg" id="complete-btn" data-week="${weekNum}">
            ${complete ? `
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Completed — Click to Undo
            ` : `
              Mark Week ${weekNum} as Complete ✓
            `}
          </button>
        </div>

        <!-- Navigation -->
        <div class="lesson-nav">
          ${prevWeek ? `
            <a href="#/week/${prevWeek}" class="lesson-nav-btn prev">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
              <div>
                <span class="nav-label">Previous</span>
                <span class="nav-week">Week ${prevWeek}: ${weeks[prevWeek - 1].title}</span>
              </div>
            </a>
          ` : '<div></div>'}
          ${nextWeek ? `
            <a href="#/week/${nextWeek}" class="lesson-nav-btn next">
              <div>
                <span class="nav-label">Next</span>
                <span class="nav-week">Week ${nextWeek}: ${weeks[nextWeek - 1].title}</span>
              </div>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </a>
          ` : '<div></div>'}
        </div>
      </div>
    </div>
  `;
}

export function initLessonEvents(app, rerender) {
    const btn = app.querySelector('#complete-btn');
    if (btn) {
        btn.addEventListener('click', () => {
            const weekNum = parseInt(btn.dataset.week, 10);
            toggleWeekComplete(weekNum);
            rerender();
        });
    }
}
