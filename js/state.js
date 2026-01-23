const state = {
  elements: [],
  selectedId: null
};

function getSelected() {
  return state.elements.find(el => el.id === state.selectedId);
}
