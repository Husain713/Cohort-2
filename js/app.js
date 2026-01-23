function render() {
  canvas.innerHTML = '';

  state.elements.forEach(el => {
    const div = document.createElement('div');
    div.className = 'element';
    div.dataset.id = el.id;


    if (el.type === 'line') {
      Object.assign(div.style, {
        left: el.x + 'px',
        top: el.y + 'px',
        width: el.width + 'px',
        height: 2 + 'px',
        borderRadius: 0 + 'px',
        transform: `rotate(${el.rotation}deg)`,
        background: el.bg,
        zIndex: el.zIndex
      });
    } else if (el.type === 'circle') { 
      Object.assign(div.style, {
        left: el.x + 'px',
        top: el.y + 'px',
        width: el.width + 'px',
        height: el.width + 'px',
        borderRadius: 50 + '%',
        background: el.bgImage ? `url(${el.bgImage})` : el.bg,
        zIndex: el.zIndex
      });

    } else if (el.type === 'text') { 
      Object.assign(div.style, {
        left: el.x + 'px',
        top: el.y + 'px',
        width: el.width + 'px',
        height: el.width + 'px',
        border: 1 + 'px solid #ccc',
        background: 'transparent',
        zIndex: el.zIndex
      });

    } else {
      Object.assign(div.style, {
        left: el.x + 'px',
        top: el.y + 'px',
        width: el.width + 'px',
        height: el.height + 'px',
        borderRadius: el.radius + 'px',
        transform: `rotate(${el.rotation}deg)`,
        background: el.bgImage ? `url(${el.bgImage})` : el.bg,
        zIndex: el.zIndex
      });
    }

    if (el.type === 'line') div.classList.add('line');
    if (el.type === 'text') div.innerText = el.text;
    if (state.selectedId === el.id) div.classList.add('selected');

    if (state.selectedId === el.id) {
    div.classList.add('selected');
    addResizeHandles(div);
    }


    canvas.appendChild(div);
  });

  

  renderLayers();
  updatePropertiesPanel();
}

load();
render();



function addResizeHandles(elDiv) {
  const positions = ['tl', 'tr', 'bl', 'br'];

  positions.forEach(pos => {
    const handle = document.createElement('div');
    handle.className = `handle ${pos}`;
    handle.dataset.pos = pos;
    if(handle.type === 'line' ) {
        if(pos === 'tr' || pos === 'tl') {
            elDiv.appendChild(handle);
        }
    } else {  
        elDiv.appendChild(handle);
    }

  });
}
