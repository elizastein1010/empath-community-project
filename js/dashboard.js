document.addEventListener('DOMContentLoaded', function () {
  setTimeout(initDashboard, 100);
});

async function initDashboard() {
  var session = await supabase.auth.getSession();
  if (!session.data.session) return;

  var userId = session.data.session.user.id;
  var { data: profile } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (!profile || profile.subscription_status !== 'active') return;

  populateWelcome(profile);
  populateStats(profile, userId);
  populateMembershipCard(profile);
  loadUpcomingEvents(userId);
  loadRecentPosts();
  loadCMECredits(userId);
}

function populateWelcome(profile) {
  var h1 = document.querySelector('.page-header h1');
  if (h1) h1.textContent = 'Welcome back, ' + (profile.full_name || 'Member');
  var subtitle = document.querySelector('.page-header p');
  if (subtitle) {
    var tierLabel = { individual: 'Individual', organization: 'Organization', health_system: 'Health System' };
    subtitle.textContent = (tierLabel[profile.membership_tier] || 'Individual') + ' Member' +
      (profile.organization ? ' — ' + profile.organization : '');
  }
}

async function populateStats(profile, userId) {
  var { data: credits } = await supabase
    .from('cme_credits')
    .select('credits')
    .eq('user_id', userId);

  var totalCredits = (credits || []).reduce(function (sum, c) { return sum + parseFloat(c.credits); }, 0);
  var creditStat = document.querySelector('[data-stat="cme-credits"]');
  if (creditStat) creditStat.textContent = totalCredits.toFixed(1);

  var { count: eventCount } = await supabase
    .from('event_rsvps')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('status', 'attended');

  var eventStat = document.querySelector('[data-stat="events-attended"]');
  if (eventStat) eventStat.textContent = eventCount || 0;
}

function populateMembershipCard(profile) {
  var tierLabel = { individual: 'Individual Plan', organization: 'Organization Plan', health_system: 'Health System Plan' };
  var tierEl = document.querySelector('[data-membership="tier"]');
  if (tierEl) tierEl.textContent = tierLabel[profile.membership_tier] || 'Individual Plan';
  var orgEl = document.querySelector('[data-membership="org"]');
  if (orgEl) orgEl.textContent = profile.organization || '';
}

async function loadUpcomingEvents(userId) {
  var container = document.getElementById('upcomingEventsList');
  if (!container) return;

  var { data: events } = await supabase
    .from('events')
    .select('*')
    .eq('is_published', true)
    .gte('event_date', new Date().toISOString())
    .order('event_date', { ascending: true })
    .limit(3);

  if (!events || events.length === 0) return;

  container.innerHTML = events.map(function (evt) {
    var date = new Date(evt.event_date);
    var month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    var day = date.getDate();
    var tagClass = 'tag-education';
    var tagLabel = evt.event_type || 'Event';
    if (evt.event_type === 'webinar') tagClass = 'tag-webinar';

    return '<div class="event-item">' +
      '<div class="event-date-badge">' +
        '<span class="month">' + month + '</span>' +
        '<span class="day">' + day + '</span>' +
      '</div>' +
      '<div class="event-info">' +
        '<h4>' + escapeHtml(evt.title) + '</h4>' +
        '<p>' + date.toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }) +
        ' — ' + (evt.location || 'Virtual') +
        ' — ' + (evt.duration_minutes || 60) + ' min' +
        (evt.cme_credits > 0 ? ' — ' + evt.cme_credits + ' CME/CE' : '') +
        '</p>' +
        '<span class="event-tag ' + tagClass + '">' + tagLabel.charAt(0).toUpperCase() + tagLabel.slice(1) + '</span>' +
      '</div>' +
    '</div>';
  }).join('');
}

async function loadRecentPosts() {
  var container = document.getElementById('recentPostsList');
  if (!container) return;

  var { data: posts } = await supabase
    .from('posts_with_details')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(4);

  if (!posts || posts.length === 0) return;

  container.innerHTML = posts.map(function (post, i) {
    var border = i < posts.length - 1 ? 'border-bottom:1px solid var(--color-border-light);' : '';
    var timeAgo = formatTimeAgo(post.created_at);
    return '<div style="padding:14px 24px;' + border + '">' +
      '<div style="margin-bottom:4px;">' +
        '<strong style="font-size:0.9rem;">' + escapeHtml(post.title) + '</strong>' +
      '</div>' +
      '<div style="font-size:0.8rem; color:var(--color-text-light);">' +
        escapeHtml(post.author_name) + ' — ' + timeAgo + ' — ' + (post.reply_count || 0) + ' replies' +
      '</div>' +
    '</div>';
  }).join('');
}

async function loadCMECredits(userId) {
  var container = document.getElementById('cmeCreditsSection');
  if (!container) return;

  var { data: credits } = await supabase
    .from('cme_credits')
    .select('*, events(title)')
    .eq('user_id', userId)
    .order('earned_date', { ascending: false })
    .limit(5);

  if (!credits || credits.length === 0) return;

  var totalCredits = credits.reduce(function (sum, c) { return sum + parseFloat(c.credits); }, 0);

  container.innerHTML =
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:20px;">' +
      '<div style="background:var(--color-bg-alt);border-radius:var(--radius-md);padding:16px;text-align:center;">' +
        '<div style="font-size:1.8rem;font-weight:800;color:var(--color-primary-dark);">' + totalCredits.toFixed(1) + '</div>' +
        '<div style="font-size:0.75rem;color:var(--color-text-muted);text-transform:uppercase;">Total Credits</div>' +
      '</div>' +
      '<div style="background:var(--color-bg-alt);border-radius:var(--radius-md);padding:16px;text-align:center;">' +
        '<div style="font-size:1.8rem;font-weight:800;color:var(--color-secondary);">' + credits.length + '</div>' +
        '<div style="font-size:0.75rem;color:var(--color-text-muted);text-transform:uppercase;">Events Completed</div>' +
      '</div>' +
    '</div>' +
    '<div style="font-size:0.85rem;font-weight:600;margin-bottom:8px;">Recent Credits</div>' +
    credits.map(function (c) {
      return '<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--color-border-light);">' +
        '<div>' +
          '<div style="font-size:0.88rem;font-weight:600;">' + escapeHtml(c.description || 'Educational Event') + '</div>' +
          '<div style="font-size:0.78rem;color:var(--color-text-light);">' + c.earned_date + '</div>' +
        '</div>' +
        '<div style="text-align:right;">' +
          '<div style="font-size:0.92rem;font-weight:700;color:var(--color-primary);">' + c.credits + '</div>' +
          '<div style="font-size:0.7rem;color:var(--color-text-light);">' + (c.credit_type || 'CME') + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
}

function formatTimeAgo(dateStr) {
  var diff = Date.now() - new Date(dateStr).getTime();
  var mins = Math.floor(diff / 60000);
  if (mins < 60) return mins + ' min ago';
  var hours = Math.floor(mins / 60);
  if (hours < 24) return hours + ' hours ago';
  var days = Math.floor(hours / 24);
  return days + ' days ago';
}

function escapeHtml(str) {
  if (!str) return '';
  var div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
