// Devin Frank Live - Main Script

// Mobile Menu Toggle. The open state is the "active" class on <nav> (see css/styles.css).
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('header nav');
  
  if (!menuToggle || !nav) return;
  
  const setOpen = open => {
    nav.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '✕' : '☰';
  };
  
  menuToggle.addEventListener('click', () => setOpen(!nav.classList.contains('active')));
  
  // Close when a link is followed, on a tap outside the header, or with Escape
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('header')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      setOpen(false);
      menuToggle.focus();
    }
  });
}

// Set active nav link based on current page
function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-menu a');
  const normalize = path => path.replace(/(?:index)?\.html$/, '').replace(/\/$/, '') || '/';
  const here = normalize(window.location.pathname);
  navLinks.forEach(link => {
    const path = normalize(link.pathname);
    const exact = path === here;
    const parent = path === '/field-notes' && here.startsWith('/field-notes/');
    link.classList.toggle('active', exact || parent);
    if (exact || parent) link.setAttribute('aria-current', exact ? 'page' : 'location');
    else link.removeAttribute('aria-current');
  });
}

// Format date for display
function formatDate(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

// Extract month and day for card display
function getDateParts(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();
  return { month, day };
}

// Format performer name for badge display
function formatPerformerBadge(performer) {
  if (!performer) return null;
  return performer.toUpperCase();
}

// Load and render events (see js/shows-source.js for where they come from)
const COLLAPSED_SHOW_COUNT = 8;

async function renderEvents() {
  const eventsContainer = document.getElementById('events-list');
  if (!eventsContainer || !window.DevinShows) return;
  const esc = window.DevinShows.escapeHtml;
  const shows = await window.DevinShows.load();

  if (shows.length === 0) {
    eventsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">♪</div>
        <h3>No Upcoming Shows</h3>
        <p>Check back soon for upcoming performances. Contact Devin to book an event.</p>
      </div>
    `;
    return;
  }

  const currentYear = String(new Date().getFullYear());
  eventsContainer.innerHTML = shows.map((event, index) => {
    const { month, day } = getDateParts(event.date);
    const year = event.date.slice(0, 4);
    const performerBadge = event.performer
      ? `<div class="event-performer-badge">${esc(formatPerformerBadge(event.performer))}</div>` : '';
    const venue = event.venueUrl
      ? `<a href="${esc(event.venueUrl)}" target="_blank" rel="noopener noreferrer" class="event-venue-title event-venue-link">${esc(event.venue)}</a>`
      : `<span class="event-venue-title">${esc(event.venue)}</span>`;
    const meta = [
      event.time && `<span class="event-time">${esc(event.time)}</span>`,
      event.city && `<span class="event-city">${esc(event.city)}</span>`
    ].filter(Boolean).join('<span class="event-separator">·</span>');

    return `
      <div class="event-card"${index >= COLLAPSED_SHOW_COUNT ? ' hidden' : ''}>
        <div class="event-card-container">
          <div class="event-date-column">
            <div class="event-date-month">${month}</div>
            <div class="event-date-day">${day}</div>
            ${year !== currentYear ? `<div class="event-date-year">${year}</div>` : ''}
          </div>
          <div class="event-content-column">
            ${performerBadge}
            <div class="event-venue-section">
              ${venue}
            </div>
            <div class="event-meta">${meta}</div>
            ${event.description ? `<p class="event-description">${esc(event.description)}</p>` : ''}
            ${event.ticketsUrl ? `<div class="event-actions"><a href="${esc(event.ticketsUrl)}" target="_blank" rel="noopener noreferrer" class="event-action-link">Get Tickets →</a></div>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (shows.length > COLLAPSED_SHOW_COUNT) {
    const moreButton = document.createElement('button');
    moreButton.type = 'button';
    moreButton.className = 'btn btn-secondary events-more';
    moreButton.textContent = `Show all ${shows.length} upcoming shows`;
    moreButton.addEventListener('click', () => {
      eventsContainer.querySelectorAll('.event-card[hidden]').forEach(card => { card.hidden = false; });
      moreButton.remove();
    });
    eventsContainer.appendChild(moreButton);
  }
}

// Song list filtering
function initSongFilters() {
  const filterCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
  const clearFiltersBtn = document.querySelector('.clear-filters');
  
  if (filterCheckboxes.length === 0) return;
  
  function filterSongs() {
    const checkedFilters = Array.from(filterCheckboxes)
      .filter(checkbox => checkbox.checked)
      .map(checkbox => checkbox.value);
    
    const songTableBody = document.querySelector('.song-table tbody');
    if (!songTableBody) return;
    
    const rows = songTableBody.querySelectorAll('tr');
    let visibleCount = 0;
    
    rows.forEach(row => {
      if (checkedFilters.length === 0) {
        row.style.display = '';
        visibleCount++;
      } else {
        const rowData = row.dataset.filters ? row.dataset.filters.split(',') : [];
        const isMatch = checkedFilters.some(filter => rowData.includes(filter));
        row.style.display = isMatch ? '' : 'none';
        if (isMatch) visibleCount++;
      }
    });
    
    // Show empty state if no results
    if (visibleCount === 0) {
      let existingEmpty = document.getElementById('songs-empty-state');
      if (!existingEmpty) {
        existingEmpty = document.createElement('tr');
        existingEmpty.id = 'songs-empty-state';
        existingEmpty.innerHTML = `
          <td colspan="5" class="empty-state" style="text-align: center; padding: var(--spacing-lg); color: var(--color-text-secondary);">
            No songs match the selected filters.
          </td>
        `;
        songTableBody.appendChild(existingEmpty);
      }
      existingEmpty.style.display = '';
    } else {
      const existingEmpty = document.getElementById('songs-empty-state');
      if (existingEmpty) {
        existingEmpty.style.display = 'none';
      }
    }
  }
  
  filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', filterSongs);
  });
  
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      filterCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
      });
      filterSongs();
    });
  }
}

// Search songs
function initSongSearch() {
  const searchInput = document.getElementById('song-search');
  if (!searchInput) return;
  
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const songTableBody = document.querySelector('.song-table tbody');
    const rows = songTableBody.querySelectorAll('tr');
    let visibleCount = 0;
    
    rows.forEach(row => {
      if (row.id === 'songs-empty-state') return;
      
      const title = row.cells[0]?.textContent.toLowerCase() || '';
      const artist = row.cells[1]?.textContent.toLowerCase() || '';
      
      const isMatch = title.includes(query) || artist.includes(query);
      row.style.display = isMatch ? '' : 'none';
      if (isMatch) visibleCount++;
    });
    
    if (visibleCount === 0) {
      let existingEmpty = document.getElementById('songs-empty-state');
      if (!existingEmpty) {
        existingEmpty = document.createElement('tr');
        existingEmpty.id = 'songs-empty-state';
        existingEmpty.innerHTML = `
          <td colspan="5" class="empty-state" style="text-align: center; padding: var(--spacing-lg); color: var(--color-text-secondary);">
            No songs found.
          </td>
        `;
        songTableBody.appendChild(existingEmpty);
      }
      existingEmpty.style.display = '';
    } else {
      const existingEmpty = document.getElementById('songs-empty-state');
      if (existingEmpty) {
        existingEmpty.style.display = 'none';
      }
    }
  });
}

// Initialize contact form
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  const submitBtn = form.querySelector('button[type="submit"]');
  const formMessage = document.getElementById('form-message');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Basic validation
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const eventDate = form.querySelector('[name="event-date"]').value.trim();
    const venue = form.querySelector('[name="venue"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();
    
    if (!name || !email || !eventDate || !venue || !message) {
      if (formMessage) {
        formMessage.innerHTML = '<div class="form-error">Please fill in all required fields.</div>';
      }
      return;
    }
    
    // Check honeypot field
    const honeypot = form.querySelector('[name="website"]')?.value;
    if (honeypot) {
      console.log('Spam detected');
      return;
    }
    
    // Disable button during submission
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        if (formMessage) {
          formMessage.innerHTML = '<div class="form-success">Thank you! Your message has been sent. Devin will be in touch soon.</div>';
        }
        form.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      if (formMessage) {
        formMessage.innerHTML = '<div class="form-error">There was an error sending your message. Please try the direct email option.</div>';
      }
      console.error('Form submission error:', error);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Inquiry';
      }
    }
  });
}

// Initialize all
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  setActiveNavLink();
  renderEvents();
  initSongFilters();
  initSongSearch();
  initContactForm();
});
