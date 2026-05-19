document.addEventListener('DOMContentLoaded', function () {
  setTimeout(initCommunity, 100);
});

async function initCommunity() {
  var session = await supabase.auth.getSession();
  if (!session.data.session) return;

  var profile = await supabase.from('profiles').select('subscription_status').eq('id', session.data.session.user.id).single();
  if (!profile.data || profile.data.subscription_status !== 'active') return;

  loadPosts();
  wireCreatePostForm();
  wireCategoryFilter();
}

var currentCategory = null;

async function loadPosts(category) {
  var postList = document.querySelector('.post-list');
  if (!postList) return;

  var query = supabase.from('posts_with_details').select('*');
  if (category && category !== 'All Posts') {
    query = query.eq('category', category);
  }
  query = query.order('created_at', { ascending: false }).limit(20);

  var { data: posts, error } = await query;
  if (error || !posts) return;

  if (posts.length === 0) {
    postList.innerHTML = '<li style="text-align:center;padding:40px;color:var(--color-text-muted);">No posts yet. Be the first to start a discussion!</li>';
    return;
  }

  postList.innerHTML = posts.map(function (post) {
    var initials = getInitials(post.author_name);
    var color = hashColor(post.author_id);
    var timeAgo = formatTimeAgo(post.created_at);
    var tierBadge = getTierBadge(post.author_tier);

    return '<li class="post-item" onclick="viewPost(\'' + post.id + '\')">' +
      '<div class="post-header">' +
        '<div class="post-avatar" style="background:' + color + ';">' + initials + '</div>' +
        '<div class="post-meta">' +
          '<strong>' + escapeHtml(post.author_name) + '</strong> ' + tierBadge +
          ' &middot; ' + timeAgo +
          ' &middot; <span style="color:var(--color-primary)">' + escapeHtml(post.category) + '</span>' +
        '</div>' +
      '</div>' +
      '<h4>' + escapeHtml(post.title) + '</h4>' +
      '<p class="post-excerpt">' + escapeHtml(truncate(post.content, 200)) + '</p>' +
      '<div class="post-footer">' +
        '<span>' + (post.likes_count || 0) + ' likes</span>' +
        '<span>' + (post.reply_count || 0) + ' replies</span>' +
        '<span>' + (post.views_count || 0) + ' views</span>' +
      '</div>' +
    '</li>';
  }).join('');
}

function wireCreatePostForm() {
  var form = document.querySelector('.create-post-card form');
  if (!form) return;

  form.onsubmit = async function (e) {
    e.preventDefault();
    var titleInput = form.querySelector('input[type="text"]');
    var categorySelect = form.querySelector('select');
    var title = titleInput.value.trim();
    var category = categorySelect.value;

    if (!title || !category || category === 'Select Category...') {
      alert('Please enter a title and select a category.');
      return;
    }

    var session = await supabase.auth.getSession();
    if (!session.data.session) return;

    var { error } = await supabase.from('posts').insert({
      author_id: session.data.session.user.id,
      title: title,
      content: title,
      category: category
    });

    if (error) {
      alert('Error creating post: ' + error.message);
      return;
    }

    titleInput.value = '';
    categorySelect.selectedIndex = 0;
    loadPosts(currentCategory);
  };
}

function wireCategoryFilter() {
  document.querySelectorAll('.category-list li a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      link.closest('.category-list').querySelectorAll('a').forEach(function (a) { a.classList.remove('active'); });
      link.classList.add('active');
      var text = link.textContent.trim();
      currentCategory = text === 'All Posts' ? null : text;
      loadPosts(currentCategory);
    });
  });
}

async function viewPost(postId) {
  await supabase.rpc('increment_views', { post_uuid: postId });
}

function getInitials(name) {
  if (!name) return '?';
  return name.split(' ').map(function (w) { return w[0]; }).join('').toUpperCase().substring(0, 2);
}

function hashColor(str) {
  var colors = [
    'linear-gradient(135deg, #4C5CA8, #3A4A8C)',
    'linear-gradient(135deg, #58BCB8, #3A9B9C)',
    'linear-gradient(135deg, #6CC488, #4AAF6A)',
    'linear-gradient(135deg, #5EACDF, #4A8CBF)',
    'linear-gradient(135deg, #f1948a, #e87068)'
  ];
  var hash = 0;
  for (var i = 0; i < (str || '').length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
  }
  return colors[Math.abs(hash) % colors.length];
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

function getTierBadge(tier) {
  if (tier === 'organization') return '<span class="member-badge badge-org">Organization</span>';
  if (tier === 'health_system') return '<span class="member-badge badge-premium">Health System</span>';
  return '<span class="member-badge badge-individual">Individual</span>';
}

function truncate(str, len) {
  if (!str || str.length <= len) return str || '';
  return str.substring(0, len) + '...';
}

function escapeHtml(str) {
  if (!str) return '';
  var div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
