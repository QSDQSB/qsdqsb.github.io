/**
 * Sharing, one way for the whole site (I012). A thing to share is a title, its address and, where it
 * has one, a picture of it (a File, drawn beforehand: Safari opens its sheet only inside the tap that
 * asked, so the picture must already be in hand when the tap comes).
 *
 *   share({ title, url, file }) → 'shared' | 'cancelled' | 'retry' | 'busy' | 'saved' | 'saved-only' | 'copied' | 'failed'
 *
 * Where the browser can hand the picture to the system's sheet, the picture goes alone: the sheet
 * offers only the apps that take every item, and most take an image but not an image with a link
 * (the card prints the address on itself). Where it can share only an address, the address goes
 * alone. Where it can share nothing, the picture is saved as a download and the address copied ('saved'; 'saved-only' when the clipboard refused). 'retry'
 * means the browser refused because the tap had gone stale: the next tap will work. 'busy': a sheet
 * is already open, and nothing more is done.
 *
 * Each kind of thing brings its own picture and its own trigger (a frame's card from the lightbox:
 * ./photobook/card.js); every trigger uses the one share glyph.
 */

export async function share({ title = document.title, url = location.href, file = null } = {}) {
  if (navigator.share) {
    const data = file && navigator.canShare?.({ files: [file] }) ? { files: [file], title } : { title, url };
    try { await navigator.share(data); return 'shared'; }
    catch (e) {
      if (e.name === 'AbortError') return 'cancelled';
      if (e.name === 'NotAllowedError') return 'retry';
      if (e.name === 'InvalidStateError') return 'busy';
      // Any other refusal (a share target that failed): fall back to the copy kept here.
    }
  }
  if (file) save(file);   // first, while the tap still counts
  const copied = await copy(url);
  if (file) return copied ? 'saved' : 'saved-only';
  return copied ? 'copied' : 'failed';
}

function save(file) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: file.name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
