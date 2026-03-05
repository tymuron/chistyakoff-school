import { getOverallProgress, getMonthProgress, isWeekComplete, getCompletedCount, getNextIncompleteWeek } from '../utils/progress.js';
import { months, weeks } from '../data/curriculum.js';

export function renderDashboard() {
    const overallProgress = getOverallProgress();
    const completedCount = getCompletedCount();
    const nextWeek = getNextIncompleteWeek();

    return `
    <div class="dashboard-page">
      <div class="dashboard-header">
        <div class="dashboard-header-text">
          <h1 class="dashboard-title">Your Progress</h1>
          <p class="dashboard-subtitle">${completedCount === 0 ? 'Start your journey — Week 1 awaits.' : completedCount === 12 ? '🎉 You\'ve completed the entire program!' : `${completedCount} of 12 weeks complete. Keep going!`}</p>
        </div>
        ${nextWeek ? `
          <a href="#/week/${nextWeek}" class="btn btn-primary">
            ${completedCount > 0 ? `Continue → Week ${nextWeek}` : 'Start Week 1 →'}
          </a>
        ` : ''}
      </div>

      <div class="progress-overview">
        <div class="progress-circle-container">
          <svg class="progress-circle" viewBox="0 0 120 120">
            <circle class="progress-circle-bg" cx="60" cy="60" r="52" />
            <circle class="progress-circle-fill" cx="60" cy="60" r="52" 
              style="--progress: ${overallProgress}" />
          </svg>
          <div class="progress-circle-text">
            <span class="progress-percent">${overallProgress}%</span>
            <span class="progress-label">Complete</span>
          </div>
        </div>
        <div class="progress-stats">
          <div class="progress-stat">
            <span class="progress-stat-num">${completedCount}</span>
            <span class="progress-stat-label">Weeks Done</span>
          </div>
          <div class="progress-stat">
            <span class="progress-stat-num">${12 - completedCount}</span>
            <span class="progress-stat-label">Weeks Left</span>
          </div>
          <div class="progress-stat">
            <span class="progress-stat-num">${completedCount * 2}+</span>
            <span class="progress-stat-label">Videos Watched</span>
          </div>
        </div>
      </div>

      <div class="months-timeline">
        ${months.map((month, mi) => {
        const monthProgress = getMonthProgress(month.weeks);
        return `
            <div class="timeline-month" style="--accent: ${month.color}">
              <div class="timeline-month-header">
                <div class="timeline-month-info">
                  <span class="timeline-month-icon">${month.icon}</span>
                  <div>
                    <h2 class="timeline-month-title">Month ${mi + 1}: ${month.title}</h2>
                    <p class="timeline-month-subtitle">${month.subtitle}</p>
                  </div>
                </div>
                <div class="timeline-month-progress">
                  <div class="mini-progress-bar">
                    <div class="mini-progress-fill" style="width: ${monthProgress}%"></div>
                  </div>
                  <span class="mini-progress-text">${monthProgress}%</span>
                </div>
              </div>
              <div class="timeline-weeks">
                ${month.weeks.map(wNum => {
            const week = weeks.find(w => w.week === wNum);
            const complete = isWeekComplete(wNum);
            const isNext = wNum === nextWeek;
            return `
                    <a href="#/week/${wNum}" class="week-card ${complete ? 'complete' : ''} ${isNext ? 'is-next' : ''}">
                      <div class="week-card-left">
                        <div class="week-card-status">
                          ${complete ? `
                            <svg class="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          ` : `
                            <span class="week-num">${wNum}</span>
                          `}
                        </div>
                        <div class="week-card-info">
                          <h3 class="week-card-title">${week.title}</h3>
                          <p class="week-card-desc">${week.goal}</p>
                        </div>
                      </div>
                      <div class="week-card-right">
                        <div class="week-card-meta">
                          <span class="meta-item">🎥 ${week.videos.length} videos</span>
                          <span class="meta-item">📖 ${week.readings.length} readings</span>
                        </div>
                        <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                      </div>
                    </a>
                  `;
        }).join('')}
              </div>
            </div>
          `;
    }).join('')}
      </div>
    </div>
  `;
}
