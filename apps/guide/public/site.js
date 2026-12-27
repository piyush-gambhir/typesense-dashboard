/* global document, window, navigator, clearTimeout, setTimeout */
const choices = document.querySelectorAll('.choices button');
for (const button of choices) {
    button.addEventListener('click', () => {
        for (const choice of choices) {
            choice.setAttribute('aria-pressed', String(choice === button));
            document.getElementById(
                choice.getAttribute('aria-controls'),
            ).hidden = choice !== button;
        }
    });
}
const copy = document.querySelector('.copy');
let timer;
copy.addEventListener('click', async () => {
    const code = document.querySelector('.install code');
    let success = false;
    try {
        if (navigator.clipboard) {
            await navigator.clipboard.writeText(code.textContent);
            success = true;
        } else {
            window.getSelection().selectAllChildren(code);
            success = document.execCommand('copy');
            if (success) window.getSelection().removeAllRanges();
        }
    } catch {
        window.getSelection().selectAllChildren(code);
    }
    const status = copy.querySelector('span');
    status.textContent = success ? 'Copied' : 'Selected. Use Copy.';
    clearTimeout(timer);
    timer = setTimeout(() => {
        status.textContent = 'Copy';
    }, 2100);
});

const options = document.querySelectorAll('.switch button');
const scenes = document.querySelectorAll('.scene');
options.forEach((option, index) =>
    option.addEventListener('click', () => {
        options.forEach((item, i) => {
            item.setAttribute('aria-pressed', String(i === index));
            scenes[i].hidden = i !== index;
        });
    }),
);

// Keep the same links and focus order at every breakpoint.
const navigation = document.querySelector('header nav');
const menu = document.createElement('button');
menu.className = 'menu-toggle';
menu.type = 'button';
menu.setAttribute('aria-label', 'Navigation menu');
menu.setAttribute('aria-expanded', 'false');
menu.innerHTML =
    '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h16"/><path d="M4 16h16"/></svg>';
navigation.querySelector('.brand').after(menu);
function expandMenu(open) {
    navigation.classList.toggle('expanded', open);
    menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () =>
    expandMenu(!navigation.classList.contains('expanded')),
);
document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) expandMenu(false);
});
navigation.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('expanded')) {
        expandMenu(false);
        menu.focus();
    }
});
navigation.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !navigation.contains(event.relatedTarget))
        expandMenu(false);
});
window
    .matchMedia('(max-width: 720px)')
    .addEventListener('change', () => expandMenu(false));
for (const group of document.querySelectorAll('.choices, .switch')) {
    const buttons = [...group.querySelectorAll('button')];
    group.addEventListener('keydown', (event) => {
        const i = buttons.indexOf(event.target);
        if (i < 0) return;
        const next = {
            Home: 0,
            End: buttons.length - 1,
            ArrowRight: (i + 1) % buttons.length,
            ArrowLeft: (i + buttons.length - 1) % buttons.length,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        buttons[next].focus();
        buttons[next].click();
    });
}
