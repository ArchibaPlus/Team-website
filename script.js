const floors = Array.from(document.querySelectorAll('main section'));
const links = Array.from(document.querySelectorAll('nav a'));
let pending = false;
function indicateFloor() {
    const threshold = window.innerHeight * 0.45;
    const current = floors.filter(section => section.getBoundingClientRect().top <= threshold).pop() || floors[0];
    for (const link of links) {
        if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    }
    pending = false;
}
function scheduleUpdate() {
    if (!pending) {
        pending = true;
        requestAnimationFrame(indicateFloor);
    }
}
window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
indicateFloor();
