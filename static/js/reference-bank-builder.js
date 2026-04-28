window.builderModel = null;
window.referenceBankData = null;

function updateProgressUI(done, total, startedAt, currentName, status) {
  const statusPill = document.getElementById('statusPill');
  const countPill = document.getElementById('countPill');
  const percentPill = document.getElementById('percentPill');
  const timePill = document.getElementById('timePill');
  const bar = document.getElementById('bar');
  if (statusPill) statusPill.textContent = status || 'Building...';
  if (countPill) countPill.textContent = `${done} / ${total}`;
  if (percentPill) percentPill.textContent = `${total ? Math.round((done / total) * 100) : 0}%`;
  if (timePill) timePill.textContent = `${startedAt ? ((Date.now() - startedAt) / 1000).toFixed(1) : 0}s`;
  if (bar) bar.style.width = `${total ? (done / total) * 100 : 0}%`;
  const logEl = document.getElementById('log');
  if (logEl && currentName) logEl.textContent += `\n${status || 'Processing'}: ${currentName}`;
}

function fileToImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => resolve({ img, url });
    img.onerror = err => { URL.revokeObjectURL(url); reject(err); };
    img.src = url;
  });
}

async function getEmbeddingFromFile(file) {
  const { img, url } = await fileToImage(file);
  try {
    const emb = tf.tidy(() => {
      const x = tf.browser.fromPixels(img)
        .resizeBilinear([224, 224])
        .toFloat()
        .div(255.0)
        .expandDims(0);
      const y = window.builderModel.predict(x);
      return Array.from(y.dataSync());
    });
    return emb;
  } finally {
    URL.revokeObjectURL(url);
  }
}

window.buildReferenceBankFromFiles = async function(selectedFiles) {
  const flat = [];
  for (const crop of Object.keys(selectedFiles)) {
    for (const file of selectedFiles[crop]) flat.push({ crop, file });
  }

  const total = flat.length;
  const startedAt = Date.now();
  const output = { meta: { createdAt: new Date().toISOString(), total }, crops: {} };

  if (!window.builderModel) {
    window.builderModel = await tf.loadLayersModel('/static/models/feature_vector/model.json');
  }

  updateProgressUI(0, total, startedAt, '', 'Building embeddings...');

  for (let i = 0; i < total; i++) {
    const { crop, file } = flat[i];
    if (!output.crops[crop]) output.crops[crop] = [];

    try {
      const embedding = await getEmbeddingFromFile(file);
      output.crops[crop].push({
        name: file.name,
        size: file.size,
        lastModified: file.lastModified,
        embedding
      });
      const logEl = document.getElementById('log');
      if (logEl) logEl.textContent += `\nDone: ${crop} → ${file.name}`;
    } catch (e) {
      const logEl = document.getElementById('log');
      if (logEl) logEl.textContent += `\nError: ${file.name} → ${e.message || e}`;
    }

    updateProgressUI(i + 1, total, startedAt, file.name, 'Processing');
    await tf.nextFrame();
  }

  window.referenceBankData = output;
  if (document.getElementById('downloadBtn')) document.getElementById('downloadBtn').disabled = false;
  if (document.getElementById('buildBtn')) document.getElementById('buildBtn').disabled = false;
  if (document.getElementById('statusPill')) document.getElementById('statusPill').textContent = 'Built successfully';
  const logEl = document.getElementById('log');
  if (logEl) logEl.textContent += '\nDone. Reference bank built in memory.';

  window.downloadReferenceBank = function () {
    const blob = new Blob([JSON.stringify(window.referenceBankData, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'reference-bank.js';
    a.click();
  };

  return output;
};