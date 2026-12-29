// Where the show schedule comes from.
// Live source: the Frank Creations Command Center's public feed of published A Change of Plans gigs,
// the same feed achangeofplansmusic.com uses. Publish, change or cancel a gig there and it updates here.
// data/events.js holds two other things:
//   - a backup copy of A Change of Plans shows, used only when the feed can't be reached
//   - any show with a different performer (such as a solo date), which is always listed
(function () {
  'use strict';

  const FEED_URL = 'https://krgvotkqeguvfiowammp.supabase.co/functions/v1/acop-public-content';
  const FEED_TIMEOUT_MS = 5000;
  const DUO = 'A Change of Plans';

  // YYYY-MM-DD in Ohio, wherever the visitor is.
  function todayKey() {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const value = type => parts.find(part => part.type === type).value;
    return `${value('year')}-${value('month')}-${value('day')}`;
  }

  async function readFeed() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FEED_TIMEOUT_MS);
    try {
      const response = await fetch(FEED_URL, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      const feed = await response.json();
      if (feed?.schema_version !== 1 || !Array.isArray(feed.events)) throw new Error('Unexpected feed format');
      // Private gigs are in the feed with no details; this site lists public shows only.
      return feed.events
        .filter(event => event.publicEvent === true && event.category === 'music')
        .map(event => ({
          date: event.date,
          startsAt: event.startsAt,
          time: String(event.time ?? '').replace(/\s*[-–]\s*(?=\d{1,2}:\d{2})/g, ' – '),
          venue: String(event.title ?? '').replace(/\bA Change\. of Plans\b/g, 'A Change of Plans'),
          eventType: event.eventType,
          performer: DUO,
          description: event.description
        }));
    } finally {
      clearTimeout(timer);
    }
  }

  async function load() {
    const local = (typeof events !== 'undefined' && Array.isArray(events) ? events : [])
      .filter(event => event.isPublic !== false);
    let duoShows;
    try {
      duoShows = await readFeed();
    } catch (error) {
      console.warn('Live show schedule unavailable; using the backup in data/events.js.', error);
      duoShows = local.filter(event => event.performer === DUO);
    }
    const today = todayKey();
    return duoShows
      .concat(local.filter(event => event.performer !== DUO))
      .filter(event => /^\d{4}-\d{2}-\d{2}$/.test(event.date || '') && event.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date) || (a.startsAt || '').localeCompare(b.startsAt || ''));
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]
    ));
  }

  let shows;
  window.DevinShows = {
    load: () => (shows = shows || load()),
    escapeHtml
  };
})();
