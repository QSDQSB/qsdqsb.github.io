/**
 * Sharing, one way for the whole site (I012). A thing to share is a title, its address and, where it
 * has one, a picture of it (a File, drawn beforehand: Safari opens its sheet only inside the tap that
 * asked, so the picture must already be in hand when the tap comes).
 *
 *   share({ title, url, file }) → 'shared' | 'cancelled' | 'retry' | 'saved' | 'copied' | 'failed'
 *
 * Where the browser can hand the picture to the system's sheet, it does, with the address. Where it
 * can share only an address and there is no picture, the address goes alone. Otherwise the picture is
 * saved as a download and the address copied. 'retry' means the browser refused because the tap had
 * gone stale (the picture was still being drawn): the next tap will work.
 *
 * Each kind of thing brings its own picture and its own trigger (a frame's card from the lightbox:
 * ./photobook/card.js); every trigger uses the one share glyph.
 */

export async function share({ title = document.title, url = location.href, file = null } = {}) {
  if (file && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title, url }); return 'shared'; }
    catch (e) {
      if (e.name === 'AbortError') return 'cancelled';
      if (e.name === 'NotAllowedError') return 'retry';
      // Any other refusal (a share target that failed): fall back to the copy kept here.
    }
  } else if (!file && navigator.share) {
    try { await navigator.share({ title, url }); return 'shared'; }
    catch (e) { if (e.name === 'AbortError') return 'cancelled'; if (e.name === 'NotAllowedError') return 'retry'; }
  }
  if (file) { save(file); await copy(url); return 'saved'; }
  return (await copy(url)) ? 'copied' : 'failed';
}

function save(file) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: file.name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
