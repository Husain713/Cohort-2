document.getElementById('export-json').onclick = () => {
  const blob = new Blob(
    [JSON.stringify(state.elements, null, 2)],
    { type: 'application/json' }
  );
  download(blob, 'design.json');
};

document.getElementById('export-html').onclick = () => {
  const html = state.elements.map(el => { 
      bg = el.bgImage ? `url(${el.bgImage})` : el.bg;
      radius = el.type === 'circle' ? '50%' : el.radius;
      height = el.type === 'circle' ? el.width : el.height;
    return `
    <div style="
      position:absolute;
      left:${el.x}px;
      top:${el.y}px;
      width:${el.width}px;
      height:${height}px;
      border-radius:${radius};
      background:${bg};
      background-size: cover;
      background-position: center;
    ">${el.text || ''}</div>
  `}).join('');

  download(new Blob([html], { type: 'text/html' }), 'design.html');
};

function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
}
