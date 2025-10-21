const inputPhoto = document.getElementById('inputPhoto');
const inputName = document.getElementById('inputName');
const photoUser = document.getElementById('photoUser');
const nameUser = document.getElementById('nameUser');
const btnSave = document.getElementById('btnSave');
const container = document.getElementById('containerEdit');

// Função que corta a imagem em 1:1 (centrado) e retorna DataURL
function cropSquareImage(img, size = 200) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // calcula crop central
  const side = Math.min(img.width, img.height);
  const sx = (img.width - side) / 2;
  const sy = (img.height - side) / 2;

  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
  return canvas.toDataURL();
}

// Atualiza imagem escolhida
inputPhoto.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      // corta em 1:1 e atualiza a src do elemento
      photoUser.src = cropSquareImage(img, 200);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

// Atualiza nome digitado
inputName.addEventListener('input', () => {
  nameUser.textContent = inputName.value;
});

// Salvar imagem final
btnSave.addEventListener('click', () => {
  html2canvas(container, { useCORS: true, scale: 2 }).then(canvas => {
    // aplicar filtro P&B
    const ctx = canvas.getContext('2d');
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
      data[i] = data[i + 1] = data[i + 2] = avg;
    }
    ctx.putImageData(imgData, 0, 0);

    // baixar o resultado
    canvas.toBlob(blob => {
      const link = document.createElement('a');
      link.download = 'card-halloween.png';
      link.href = URL.createObjectURL(blob);
      link.click();
      URL.revokeObjectURL(link.href);
    }, 'image/png');
  });
});

// Carrega html2canvas dinamicamente
const script = document.createElement('script');
script.src = "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js";
document.body.appendChild(script);
