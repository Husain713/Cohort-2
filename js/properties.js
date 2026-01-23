const widthInput = document.getElementById('prop-width');
const heightInput = document.getElementById('prop-height');
const bgInput = document.getElementById('prop-bg');
const textInput = document.getElementById('prop-text');
const radiusInput = document.getElementById('prop-radius');
const rotateInput = document.getElementById('prop-rotate');
const bgImageInput = document.getElementById('prop-bg-image');
const importJson = document.getElementById('import-json');
const importRender = document.getElementById('import-render');


function updatePropertiesPanel() {
  const el = getSelected();
  if (!el) return;

  widthInput.value = el.width;
  heightInput.value = el.height;
  bgInput.value = el.bg;
  textInput.value = el.text;
  radiusInput.value = el.radius;
  rotateInput.value = el.rotation;

  document.querySelectorAll('.props').forEach(div => div.style.display = 'none');
  document.querySelectorAll('.prop-' + el.type).forEach(div => div.style.display = 'block');
}

widthInput.oninput = e => { getSelected().width = +e.target.value; render(); };
heightInput.oninput = e => { getSelected().height = +e.target.value; render(); };
bgInput.oninput = e => { getSelected().bg = e.target.value; render(); };
textInput.oninput = e => { getSelected().text = e.target.value; render(); };
radiusInput.oninput = e => { getSelected().radius = e.target.value; render(); };
rotateInput.oninput = e => { getSelected().rotation = +e.target.value; render(); };




bgImageInput.onchange = (e) => {
  const el = getSelected();
  if (!el) return;

  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    el.bgImage = reader.result; // base64
    render();
    save();
  };

  reader.readAsDataURL(file);
};

importRender.onclick = () => {
  try {
    const importedElements = JSON.parse(importJson.value);    
    state.elements = importedElements;
    render();
    save();
    importJson.value = '';
    alert("Import successful!");
  } catch (e) {
    alert("Invalid JSON");
  }
}