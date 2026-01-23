function save() {
  localStorage.setItem('figma_editor', JSON.stringify(state.elements));
}

function load() {
  const data = localStorage.getItem('figma_editor');
  if (data) state.elements = JSON.parse(data);
}
