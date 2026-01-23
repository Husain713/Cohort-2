/*
canvas.addEventListener('mousedown', e => {
  const target = e.target.closest('.element');
  if (!target) return;

  const el = getSelected();
  let offsetX = e.clientX - el.x;
  let offsetY = e.clientY - el.y;

  function move(ev) {
    el.x = Math.max(0, ev.clientX - offsetX);
    el.y = Math.max(0, ev.clientY - offsetY);
    render();
  }

  function stop() {
    window.removeEventListener('mousemove', move);
    window.removeEventListener('mouseup', stop);
    save();
  }

  window.addEventListener('mousemove', move);
  window.addEventListener('mouseup', stop);
});


canvas.addEventListener('mousedown', e => {
  if (!e.target.classList.contains('handle')) return;

  e.stopPropagation(); // drag se bachao

  const el = getSelected();
  const handle = e.target.dataset.pos;

  const startX = e.clientX;
  const startY = e.clientY;

  const startWidth = el.width;
  const startHeight = el.height;
  const startXPos = el.x;
  const startYPos = el.y;

  function resize(ev) {
    const dx = ev.clientX - startX;
    const dy = ev.clientY - startY;

    resizeLogic(el, handle, dx, dy,
      startWidth, startHeight, startXPos, startYPos
    );

    render();
  }

  function stop() {
    window.removeEventListener('mousemove', resize);
    window.removeEventListener('mouseup', stop);
    save();
  }

  window.addEventListener('mousemove', resize);
  window.addEventListener('mouseup', stop);
});

*/


// =====================
// DRAG ELEMENT
// =====================
canvas.addEventListener('mousedown', (e) => {
  const elementDiv = e.target.closest('.element');

  // ignore if clicking resize handle
  if (!elementDiv || e.target.classList.contains('handle')) return;

  const el = getSelected();
  if (!el) return;

  const startMouseX = e.clientX;
  const startMouseY = e.clientY;

  const startX = el.x;
  const startY = el.y;

  function onMove(ev) {
    const dx = ev.clientX - startMouseX;
    const dy = ev.clientY - startMouseY;

    el.x = Math.max(0, startX + dx);
    el.y = Math.max(0, startY + dy);

    render();
  }

  function onStop() {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onStop);
    save();
  }

  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onStop);
});


// =====================
// RESIZE ELEMENT
// =====================
canvas.addEventListener('mousedown', (e) => {
  if (!e.target.classList.contains('handle')) return;

  e.stopPropagation(); // prevent drag

  const el = getSelected();
  if (!el) return;

  const handle = e.target.dataset.pos;

  const startMouseX = e.clientX;
  const startMouseY = e.clientY;

  const startWidth = el.width;
  const startHeight = el.height;
  const startX = el.x;
  const startY = el.y;
  const startRadius = el.radius;

  function onResize(ev) {
    const dx = ev.clientX - startMouseX;
    const dy = ev.clientY - startMouseY;

    applyResize(el, handle, dx, dy, startWidth, startHeight, startRadius, startX, startY);
    render();
  }

  function onStop() {
    window.removeEventListener('mousemove', onResize);
    window.removeEventListener('mouseup', onStop);
    save();
  }

  window.addEventListener('mousemove', onResize);
  window.addEventListener('mouseup', onStop);
});


// =====================
// RESIZE LOGIC
// =====================
function applyResize(el, handle, dx, dy, w, h, r, x, y) {
  const MIN_SIZE = 30;

  console.log('Resizing',el, handle, dx, dy, r);

  switch (handle) {
    case 'br':
      el.width = Math.max(MIN_SIZE, w + dx);
      el.height = Math.max(MIN_SIZE, h + dy);
      break;

    case 'tr':
      el.width = Math.max(MIN_SIZE, w + dx);
      el.height = Math.max(MIN_SIZE, h - dy);
      el.y = y + dy;
      break;

    case 'bl':
      el.width = Math.max(MIN_SIZE, w - dx);
      el.height = Math.max(MIN_SIZE, h + dy);
      el.x = x + dx;
      break;

    case 'tl':
      el.width = Math.max(MIN_SIZE, w - dx);
      el.height = Math.max(MIN_SIZE, h - dy);
      el.x = x + dx;
      el.y = y + dy;
      break;
  }
}


// function resizeLogic(el, handle, dx, dy, w, h, x, y) {
//   const minSize = 30;

//   if (handle === 'br') {
//     el.width = Math.max(minSize, w + dx);
//     el.height = Math.max(minSize, h + dy);
//   }

//   if (handle === 'tr') {
//     el.width = Math.max(minSize, w + dx);
//     el.height = Math.max(minSize, h - dy);
//     el.y = y + dy;
//   }

//   if (handle === 'bl') {
//     el.width = Math.max(minSize, w - dx);
//     el.height = Math.max(minSize, h + dy);
//     el.x = x + dx;
//   }

//   if (handle === 'tl') {
//     el.width = Math.max(minSize, w - dx);
//     el.height = Math.max(minSize, h - dy);
//     el.x = x + dx;
//     el.y = y + dy;
//   }
// }
