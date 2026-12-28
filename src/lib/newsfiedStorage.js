import initialData from '../data/newsfied.json';

const STORAGE_KEY = 'astrofied_newsfied_posts';
const SYNC_EVENT = 'astrofied_newsfied_sync';

/**
 * Returns the current date and time formatted in Indian Standard Time (IST).
 * Example: "03 Nov 2026 • 10:35 AM IST"
 */
export function getCurrentISTFormatted(date = new Date()) {
  try {
    const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
    const datePart = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(d);

    const timePart = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(d);

    return `${datePart} • ${timePart.toUpperCase()} IST`;
  } catch {
    return 'LIVE IST';
  }
}

/**
 * Synchronous initial getter to prevent UI flicker on initial render
 */
export function getInitialPostsSync() {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached !== null) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return initialData || [];
}

/**
 * Normalizes and resolves Newsfied image URLs safely across routes (e.g., /admin, /#newsfied).
 */
export function getNewsfiedImageUrl(imagePath) {
  if (!imagePath || typeof imagePath !== 'string') return '';
  const trimmed = imagePath.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:') || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  // Strip any leading ./ or /
  let clean = trimmed.replace(/^(\.\/|\/)+/, '');
  if (clean.startsWith('news/') && /\.(png|jpe?g)$/i.test(clean)) {
    clean = clean.replace(/\.(png|jpe?g)$/i, '.webp');
  }
  return `/${clean}`;
}

/**
 * Get all Newsfied posts. Tries local API first, falls back to localStorage, then bundled JSON.
 */
export async function getNewsfiedPosts() {
  // Try fetching from local API endpoint
  try {
    const res = await fetch('/api/newsfied', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
          console.warn('Could not cache posts in localStorage:', e);
        }
        return data;
      }
    }
  } catch {
    // API not available, proceed to fallback
  }

  // Fallback to localStorage
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached !== null) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Parsing error
  }

  // Default to bundled initial data
  return initialData || [];
}

/**
 * Helper to call the local Newsfied Vite API and surface real server errors cleanly.
 */
async function requestNewsfiedApi(url, options) {
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: data?.error || `Server error (HTTP ${res.status})` };
    }
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err?.message || 'Unable to reach local Newsfied API.' };
  }
}

/**
 * Publish a new update to Newsfied.
 */
export async function publishNewsfiedPost(newPost) {
  const post = {
    id: newPost.id || `news_${Date.now()}`,
    title: newPost.title.trim(),
    content: newPost.content.trim(),
    image: newPost.image || '',
    imageAspectRatio: newPost.imageAspectRatio || '1:1',
    gradient: newPost.gradient || 'from-[#fbb034] via-[#ff9900] to-[#ff5e36]',
    istFormatted: newPost.istFormatted || getCurrentISTFormatted(),
    timestamp: Date.now(),
    badge: newPost.badge || 'LIVE UPDATE',
  };

  // Persist to src/data/newsfied.json via local Vite API first
  const apiRes = await requestNewsfiedApi('/api/newsfied', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  });

  if (!apiRes.ok) {
    return { success: false, savedViaApi: false, error: apiRes.error };
  }

  if (apiRes.data?.post?.image) {
    post.image = apiRes.data.post.image;
  }

  // Update localStorage with normalized image URL
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    let list = cached ? JSON.parse(cached) : [...initialData];
    list = [post, ...list.filter((p) => p.id !== post.id)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: list }));
    return { success: true, post, savedViaApi: true };
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
    return { success: true, post, savedViaApi: true, warning: err.message };
  }
}

/**
 * Delete a post from Newsfied.
 */
export async function deleteNewsfiedPost(postId) {
  const apiRes = await requestNewsfiedApi(`/api/newsfied/${postId}`, { method: 'DELETE' });
  if (!apiRes.ok) {
    return { success: false, error: apiRes.error };
  }

  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    let list = cached !== null ? JSON.parse(cached) : [...initialData];
    const updated = list.filter((p) => String(p.id) !== String(postId));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: updated }));
    return { success: true, count: updated.length };
  } catch (err) {
    console.error('Failed to delete post:', err);
    return { success: false, error: err.message };
  }
}

/**
 * Update the image (and optional aspect ratio) of an existing post.
 */
export async function updateNewsfiedPostImage(postId, newImage, imageAspectRatio = '1:1') {
  const apiRes = await requestNewsfiedApi(`/api/newsfied/${postId}/image`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: newImage, imageAspectRatio }),
  });

  if (!apiRes.ok) {
    return { success: false, error: apiRes.error };
  }

  const finalImage = apiRes.data?.image || newImage;

  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    let list = cached !== null ? JSON.parse(cached) : [...initialData];
    const updated = list.map((p) => {
      if (String(p.id) === String(postId)) {
        return { ...p, image: finalImage, imageAspectRatio };
      }
      return p;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: updated }));
    return { success: true, image: finalImage, imageAspectRatio };
  } catch (err) {
    console.error('Failed to update post image in localStorage:', err);
    return { success: true, image: finalImage, imageAspectRatio };
  }
}

/**
 * Update an existing post in Newsfied (text, title, badge, timestamp, image).
 */
export async function updateNewsfiedPost(postId, updatedFields) {
  const apiRes = await requestNewsfiedApi(`/api/newsfied/${postId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedFields),
  });

  if (!apiRes.ok) {
    return { success: false, savedViaApi: false, error: apiRes.error };
  }

  const updatedPost = apiRes.data?.post || { ...updatedFields, id: postId };

  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    let list = cached !== null ? JSON.parse(cached) : [...initialData];
    list = list.map((p) => {
      if (String(p.id) === String(postId)) {
        return { ...p, ...updatedPost };
      }
      return p;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: list }));
    return { success: true, post: updatedPost, savedViaApi: true };
  } catch (err) {
    console.error('Failed to update post in localStorage:', err);
    return { success: false, error: err.message };
  }
}

/**
 * Subscribe to Newsfied updates (across components and tabs).
 */
export function subscribeToNewsfied(callback) {
  const handleCustomSync = (e) => {
    if (e.detail) callback(e.detail);
  };
  const handleStorageSync = (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      try {
        callback(JSON.parse(e.newValue));
      } catch {
        // ignore
      }
    }
  };

  window.addEventListener(SYNC_EVENT, handleCustomSync);
  window.addEventListener('storage', handleStorageSync);

  return () => {
    window.removeEventListener(SYNC_EVENT, handleCustomSync);
    window.removeEventListener('storage', handleStorageSync);
  };
}
