// Switches language without loading a new page: fetches the page in the
// other language and copies only its words over. The road, the face and the
// clouds are the same in every language, so they stay where they are.
//
// If anything goes wrong, the link simply opens the other page.

const COPIED = ['href', 'aria-label', 'aria-current'];

// Both pages come from the same template, so their elements line up. Collects
// the changes, or returns false where the two pages do not match.
function compare(now: Node, next: Node, changes: (() => void)[]): boolean {
  if (now.nodeName !== next.nodeName) return false;
  if (now instanceof Text) {
    if (now.data !== next.textContent) changes.push(() => (now.data = next.textContent!));
    return true;
  }
  if (now instanceof Element) {
    for (const name of COPIED) {
      const value = (next as Element).getAttribute(name);
      if (value === now.getAttribute(name)) continue;
      changes.push(() => (value === null ? now.removeAttribute(name) : now.setAttribute(name, value)));
    }
    // road.js draws the road in here.
    if (now.matches('.road')) return true;
  }
  const a = [...now.childNodes].filter((n) => !(n instanceof Element && n.matches('.confetti')));
  const b = [...next.childNodes];
  const inside: (() => void)[] = [];
  if (a.length === b.length && a.every((child, i) => compare(child, b[i], inside))) {
    changes.push(...inside);
    return true;
  }
  // A link can sit elsewhere in a translated sentence, so then the whole
  // sentence is copied. Not the parts that road.js holds on to.
  if (!(now instanceof Element) || now.querySelector('.wheel, .stop, .chip, .buddy')) return false;
  changes.push(() => now.replaceChildren(...b));
  return true;
}

async function show(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(response.statusText);
  const next = new DOMParser().parseFromString(await response.text(), 'text/html');
  const changes: (() => void)[] = [];
  if (!compare(document.querySelector('.world')!, next.querySelector('.world')!, changes)) throw new Error('Pages differ');
  return () => {
    changes.forEach((change) => change());
    document.title = next.title;
    document.documentElement.lang = next.documentElement.lang;
  };
}

let latest = 0;
async function go(url: string, isNew: boolean) {
  const mine = ++latest;
  try {
    const apply = await show(url);
    if (mine !== latest) return;
    apply();
    if (isNew) history.pushState(null, '', url);
    here = location.pathname;
  } catch {
    if (mine !== latest) return;
    if (isNew) location.assign(url);
    else location.reload();
  }
}

let here = location.pathname;
document.querySelector('.languages')!.addEventListener('click', (e) => {
  const { button, ctrlKey, metaKey, shiftKey, altKey } = e as MouseEvent;
  const link = (e.target as Element).closest('a');
  if (!link || button || ctrlKey || metaKey || shiftKey || altKey) return;
  e.preventDefault();
  if (link.pathname !== location.pathname) go(link.href, true);
});

// The back and forward buttons. Jumps to a section keep the same path.
addEventListener('popstate', () => {
  if (location.pathname !== here) go(location.href, false);
});
