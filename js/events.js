document.addEventListener('DOMContentLoaded', function () {
  setTimeout(initEvents, 100);
});

async function initEvents() {
  var session = await supabase.auth.getSession();
  if (!session.data.session) return;

  var profile = await supabase.from('profiles').select('subscription_status').eq('id', session.data.session.user.id).single();
  if (!profile.data || profile.data.subscription_status !== 'active') return;

  loadUpcomingEvents(session.data.session.user.id);
  loadPastRecordings();
}

async function loadUpcomingEvents(userId) {
  var container = document.getElementById('upcomingEventsGrid');
  if (!container) return;

  var { data: events } = await supabase
    .from('events')
    .select('*')
    .eq('is_published', true)
    .gte('event_date', new Date().toISOString())
    .order('event_date', { ascending: true });

  if (!events || events.length === 0) return;

  var { data: rsvps } = await supabase
    .from('event_rsvps')
    .select('event_id, status')
    .eq('user_id', userId);

  var rsvpMap = {};
  (rsvps || []).forEach(function (r) { rsvpMap[r.event_id] = r.status; });

  container.innerHTML = events.map(function (evt) {
    var bannerClass = 'banner-education';
    var bannerLabel = (evt.event_type || 'event').toUpperCase();
    if (evt.event_type === 'webinar') bannerClass = 'banner-webinar';
    if (evt.event_type === 'summit') bannerClass = 'banner-summit';

    var date = new Date(evt.event_date);
    var dateStr = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    var timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });

    var isRsvpd = rsvpMap[evt.id] === 'registered' || rsvpMap[evt.id] === 'attended';
    var rsvpBtn = isRsvpd
      ? '<span class="btn btn-outline btn-sm" style="pointer-events:none;opacity:0.7;">Registered</span>'
      : '<a href="#" class="btn btn-primary btn-sm" onclick="handleRSVP(\'' + evt.id + '\', this); return false;">RSVP</a>';

    return '<div class="event-card">' +
      '<div class="event-card-banner ' + bannerClass + '">' +
        '<div style="text-align:center;color:#fff;">' +
          '<div style="font-size:0.85rem;opacity:0.8;">' + bannerLabel + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="event-card-body">' +
        '<span class="event-tag tag-education">' + (evt.event_type || 'Event') + '</span>' +
        '<h3>' + escapeHtml(evt.title) + '</h3>' +
        '<p>' + escapeHtml(evt.description || '') + '</p>' +
        '<div class="event-detail-row">' + dateStr + ' — ' + timeStr + '</div>' +
        '<div class="event-detail-row">' + (evt.location || 'Virtual (Zoom)') + ' — ' + (evt.duration_minutes || 60) + ' minutes</div>' +
        (evt.cme_credits > 0 ? '<div class="event-detail-row">' + evt.cme_credits + ' CME/CE credits</div>' : '') +
      '</div>' +
      '<div class="event-card-footer">' +
        '<span style="font-size:0.82rem;color:var(--color-text-muted);">All Members</span>' +
        rsvpBtn +
      '</div>' +
    '</div>';
  }).join('');
}

async function loadPastRecordings() {
  var container = document.getElementById('pastRecordingsGrid');
  if (!container) return;

  var { data: events } = await supabase
    .from('events')
    .select('*')
    .eq('is_published', true)
    .lt('event_date', new Date().toISOString())
    .not('recording_url', 'is', null)
    .order('event_date', { ascending: false })
    .limit(6);

  if (!events || events.length === 0) return;

  container.innerHTML = events.map(function (evt) {
    var date = new Date(evt.event_date);
    var monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    var iconColors = ['feature-icon-blue', 'feature-icon-lavender', 'feature-icon-teal', 'feature-icon-sage'];
    var color = iconColors[Math.abs(evt.title.length) % iconColors.length];

    return '<div class="resource-card">' +
      '<div class="resource-icon ' + color + '">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>' +
      '</div>' +
      '<div>' +
        '<h4>' + escapeHtml(evt.title) + '</h4>' +
        '<p>' + (evt.event_type || 'Event') + ' — ' + monthYear + ' — ' + (evt.duration_minutes || 60) + ' min' +
        (evt.cme_credits > 0 ? ' — ' + evt.cme_credits + ' CME/CE' : '') + '</p>' +
      '</div>' +
    '</div>';
  }).join('');
}

async function handleRSVP(eventId, btn) {
  var session = await supabase.auth.getSession();
  if (!session.data.session) {
    openModal('login');
    return;
  }

  var { error } = await supabase.from('event_rsvps').insert({
    event_id: eventId,
    user_id: session.data.session.user.id
  });

  if (error) {
    if (error.code === '23505') {
      alert('You are already registered for this event.');
    } else {
      alert('Error: ' + error.message);
    }
    return;
  }

  btn.outerHTML = '<span class="btn btn-outline btn-sm" style="pointer-events:none;opacity:0.7;">Registered</span>';
}

function escapeHtml(str) {
  if (!str) return '';
  var div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
