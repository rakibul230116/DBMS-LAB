// api.js  —  Shared API helper used by all pages
const API = 'http://localhost:5000/api';

async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('edu_token');
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = 'Bearer ' + token;

  const res = await fetch(API + endpoint, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function getSession() {
  const raw = localStorage.getItem('edu_session');
  return raw ? JSON.parse(raw) : null;
}

function logout() {
  localStorage.removeItem('edu_token');
  localStorage.removeItem('edu_session');
  localStorage.removeItem('edu_role');
  window.location.href = 'login.html';
}

// Avatar helpers
const AVATAR_COLORS = [
  'linear-gradient(135deg,#4f8ef7,#3b7ff5)',
  'linear-gradient(135deg,#a78bfa,#7c5cf6)',
  'linear-gradient(135deg,#34d399,#059669)',
  'linear-gradient(135deg,#f5c842,#f59e0b)',
  'linear-gradient(135deg,#f87171,#ef4444)',
  'linear-gradient(135deg,#fb923c,#f97316)',
];

function avatarColor(name) {
  let s = 0; for (const c of (name||'A')) s += c.charCodeAt(0);
  return AVATAR_COLORS[s % AVATAR_COLORS.length];
}

function initials(name) {
  return (name||'?').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}
