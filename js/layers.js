const layers = document.getElementById('layers');

const text_svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
  <path d="M288 248v28c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-28c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm-12 72H108c-6.6 0-12 5.4-12 12v28c0 6.6 5.4 12 12 12h168c6.6 0 12-5.4 12-12v-28c0-6.6-5.4-12-12-12zm108-188.1V464c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V48C0 21.5 21.5 0 48 0h204.1C264.8 0 277 5.1 286 14.1L369.9 98c9 8.9 14.1 21.2 14.1 33.9zm-128-80V128h76.1L256 51.9zM336 464V176H232c-13.3 0-24-10.7-24-24V48H48v416h288z"/>
</svg>
`;

const line_svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
  <path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z"/>
</svg>
`;

const rect_svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
  <path d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"/>
</svg>
`;

const circle_svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200z"/>
</svg>
`;

function renderLayers() {
  layers.innerHTML = '<h3>Layers</h3>';

  state.elements.forEach(el => {

     let icon = '';
    switch (el.type) {
      case 'text':
        icon  = text_svg; 
        break;
      case 'line':
        icon = line_svg;
        break;
      case 'rect':
        icon = rect_svg;
        break;
      case 'circle':
        icon = circle_svg;
        break;
    }


    const div = document.createElement('div');
    div.innerHTML = icon + ' ' + el.type + ' - ' + el.id.slice(0, 4);
    div.className = 'layer-item' + (state.selectedId === el.id ? ' selected' : '');
    div.onclick = () => {
      state.selectedId = el.id;
      render();
    };
    layers.appendChild(div);
  });
}
