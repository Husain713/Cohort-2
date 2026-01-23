const canvas = document.getElementById('canvas');

function createElement(type) {

    if (!['rect', 'text', 'line', 'circle'].includes(type)) return;
    
     width = 80;
     height = 80;
     radius = 0;
     bg =  'transparent';

    if (type === 'line') {
        width = 120;
        height = 2;
        bg = '#ccc';
    } else if (type === 'circle') {
        width = 80;
        height = 80;
        radius = 50;
        bg = '#9e7b4c';
    } else if (type === 'rect') {
        width = 120;
        height = 80;
        bg = '#6366f1';
    }


  const el = {
    id: crypto.randomUUID(),
    type,
    x: 50,
    y: 50,
    width: width || 120,
    height: height,
    radius: type === 'circle' ? radius + 'px' : '0px',
    rotation: 0,
    bg: bg ? bg : '#6366f1',
    bgImage: '',
    text: type === 'text' ? 'Text' : '',
    zIndex: state.elements.length + 1
  };

  state.elements.push(el);
  state.selectedId = el.id;
  render();
  save();
}

document.getElementById('add-rect').onclick = () => createElement('rect');
document.getElementById('add-text').onclick = () => createElement('text');
document.getElementById('add-line').onclick = () => createElement('line');
document.getElementById('add-circle').onclick = () => createElement('circle');