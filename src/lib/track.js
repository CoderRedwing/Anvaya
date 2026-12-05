import { site } from '../data/site.js';

const configured = () => !site.waitlistUrl.includes('REPLACE');
const post = (body) =>
  fetch(site.waitlistUrl, {
    method: 'POST',
    mode: 'no-cors',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body),
  });

function deviceId() {
  try {
    let id = localStorage.getItem('anvaya_device');
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem('anvaya_device', id);
    }
    return id;
  } catch {
    return null;
  }
}

// Anonymous count: no name, no email. One count per device per button.
export function trackClick(button) {
  if (!configured()) return;
  const device = deviceId();
  if (!device) return;
  const key = `anvaya_clicked_${button}`;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
  } catch { /* ignore */ }
  post({ action: 'click', button, device }).catch(() => {});
}

// Waitlist with email. Also counts the device once.
export async function sendSignup(email) {
  if (!configured()) throw new Error('Set waitlistUrl in src/data/site.js');
  await post({ action: 'signup', email });
  trackClick('waitlist_joined');
}

// Waitlist without email: just counts the device.
export async function countMeIn() {
  if (!configured()) throw new Error('Set waitlistUrl in src/data/site.js');
  trackClick('waitlist_anonymous');
}

// Returns a number only if the server decides it is public (>= threshold).
export async function fetchPublicCount() {
  if (!configured()) return null;
  try {
    const res = await fetch(site.waitlistUrl);
    const data = await res.json();
    return data.visible ? data.count : null;
  } catch {
    return null;
  }
}
