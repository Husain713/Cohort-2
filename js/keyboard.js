window.addEventListener('keydown', e => {
  const el = getSelected();
  if (!el) return;

  if (e.key === 'Delete') {
    state.elements = state.elements.filter(x => x.id !== el.id);
    state.selectedId = null;
  }

  if (e.key === 'ArrowRight') el.x += 5;
  if (e.key === 'ArrowLeft') el.x -= 5;
  if (e.key === 'ArrowDown') el.y += 5;
  if (e.key === 'ArrowUp') el.y -= 5;

  render();
  save();
});
