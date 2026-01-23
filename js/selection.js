canvas.addEventListener('mousedown', e => {
  const el = e.target.closest('.element');

  if (!el) {
    state.selectedId = null;
    render();
    return;
  }

  state.selectedId = el.dataset.id;
  render();
});
