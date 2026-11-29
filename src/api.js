const base = (window.__TAINO_API_BASE_URL__ || import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');
let token;
export const telegram = window.Telegram?.WebApp;
export const botUrl = 'https://t.me/tainosantabot';
export const imageUrl = value => value?.startsWith('/api/') ? base + value : value;
export const webUrl = value => {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined; }
  catch { return undefined; }
};
async function request(path, method = 'GET', body, guest = false) {
  const form = body instanceof FormData;
  const headers = { Accept: 'application/json' };
  if (body !== undefined && !form) headers['Content-Type'] = 'application/json';
  if (token && !guest) headers.Authorization = 'Bearer ' + token;
  const response = await fetch(base + '/api' + path, { method, headers, body: form ? body : JSON.stringify(body) });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || 'Не удалось выполнить запрос. Попробуй ещё раз.');
  return data;
}
const room = id => '/rooms/' + encodeURIComponent(id);
const personal = id => '/me/wishlists' + (id == null ? '' : '/' + encodeURIComponent(id));
const admin = id => '/admin' + room(id);
const member = (id, memberId) => admin(id) + '/members/' + encodeURIComponent(memberId);
const wishlist = (id, isRoom, memberId) => isRoom ? (memberId ? member(id, memberId) : room(id) + '/me') + '/wishlist' : personal(id);
export const live = {
  async login(initData) {
    const session = await request('/auth/telegram', 'POST', { initData }, true);
    token = session.accessToken;
    return request('/me');
  },
  track: body => request('/track/open', 'POST', body, true),
  rooms: archived => request('/rooms' + (archived ? '/archived' : '')),
  publicRooms: q => request('/rooms/public?q=' + encodeURIComponent(q)),
  room: id => request(room(id)),
  createRoom: data => request('/rooms', 'POST', data),
  updateRoom: (id, data) => request(room(id), 'PUT', data),
  join: ({ code, roomId }) => roomId ? request('/rooms/join-public', 'POST', { roomId }) : request('/rooms/join', 'POST', { code }),
  leave: id => request(room(id) + '/leave', 'POST'),
  deleteRoom: id => request(room(id), 'DELETE'),
  assignment: id => request(room(id) + '/assignment'),
  claim: (id, itemId, on) => request(room(id) + '/assignment/claims/' + encodeURIComponent(itemId), on ? 'POST' : 'DELETE'),
  draw: (id, redraw) => request(admin(id) + '/draw?confirm=true&redraw=' + Boolean(redraw), 'POST'),
  form: (id, memberId) => request((memberId ? member(id, memberId) : room(id) + '/me') + '/form'),
  saveForm: (id, data, memberId) => request((memberId ? member(id, memberId) : room(id) + '/me') + '/form', 'PUT', data),
  people: id => request(admin(id) + '/participants'),
  kick: (id, memberId) => request(member(id, memberId) + '/kick', 'POST'),
  requests: (id, asAdmin) => request((asAdmin ? admin(id) : room(id) + '/me') + '/change-requests'),
  askChange: (id, data) => request(room(id) + '/me/change-requests', 'POST', data),
  decide: (id, requestId, data) => request(admin(id) + '/change-requests/' + encodeURIComponent(requestId) + '/decide', 'POST', data),
  wishlists: () => request(personal()),
  wishlist: (id, isRoom, memberId) => request(wishlist(id, isRoom, memberId)),
  createList: data => request(personal(), 'POST', data),
  renameList: (id, data) => request(personal(id), 'PUT', data),
  deleteList: id => request(personal(id), 'DELETE'),
  attach: (id, roomId) => request(personal(id) + '/attach', 'POST', { roomId }),
  copy: (id, fromRoomId) => request(wishlist(id, true) + '/copy', 'POST', { fromRoomId }),
  shared: key => request('/wishlists/shared/' + encodeURIComponent(key), 'GET', undefined, true),
  saveItem: (id, isRoom, itemId, data, memberId) => request(wishlist(id, isRoom, memberId) + '/items' + (itemId ? '/' + encodeURIComponent(itemId) : ''), itemId ? 'PUT' : 'POST', data),
  removeItem: (id, isRoom, itemId, memberId) => request(wishlist(id, isRoom, memberId) + '/items/' + encodeURIComponent(itemId), 'DELETE'),
  upload: (id, isRoom, file) => {
    const data = new FormData();
    data.append('file', file);
    return request((isRoom ? room(id) + '/me' : '/me') + '/images', 'POST', data);
  },
};