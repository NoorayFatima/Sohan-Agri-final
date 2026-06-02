function normalizeKey(text) {
    return text.trim().toLowerCase();
}

// ── URDU MAP ──
const URDU_MAP = {
    "corn": "مکئی",
    "cotton": "کپاس",
    "mango": "آم",
    "potato": "آلو",

    "maize blight": "پتوں کی جھلساؤ",
    "common rust": "عام زنگ",
    "gray leaf spot": "پتوں کے دھبے",
    "bacterial blight": "بیکٹیریائی جھلساؤ",
    "curl virus": "پتہ مڑنے کا وائرس",
    "fusarium wilt": "مرجھاؤ بیماری",
    "leaf reddening": "پتوں کا سرخ ہونا",
    "target spot": "نشانہ دار دھبے",
    "anthracnose": "اینٹھراکنوز",
    "bacterial canker": "کینکر بیماری",
    "die back": "خشک ہونا",
    "powdery mildew": "سفید پھپھوندی",
    "sooty mould": "کالی پھپھوندی",
    "early blight": "ابتدائی جھلساؤ",
    "late blight": "دیر سے جھلساؤ",
    "cyst nematode": "جڑ کا کیڑا",
    "potato virus": "آلو وائرس",
    "fungal diseases": "پھپھوندی بیماریاں",
    "plant pests": "کیڑے مکوڑے",
    "healthy": "صحت مند",
    "healthy leaf": "صحت مند پتا"
};

// ── CONFIG ──
const CROP_LABELS = ["Corn", "Cotton", "Mango", "Potato"];

const DISEASE_CONFIG = {
    "Corn": { path: '/static/models/corn/model.json', labels: ["Maize Blight", "Common Rust", "Gray Leaf Spot", "Healthy"] },
    "Cotton": { path: '/static/models/cotton/model.json', labels: ["Bacterial Blight", "Curl Virus", "Fusarium Wilt", "Healthy Leaf", "Leaf Reddening", "Target spot"] },
    "Mango": { path: '/static/models/mango/model.json', labels: ["Anthracnose", "Bacterial Canker", "Die Back", "Healthy", "Powdery Mildew", "Sooty Mould"] },
    "Potato": { path: '/static/models/potato/model.json', labels: ["Cyst Nematode", "Early Blight", "Fungal Diseases", "Healthy", "Late Blight", "Plant Pests", "Potato Virus"] }
};

// ── STATE ──
let classifier, videoStream, currentAudio;
let modelCache = {};
let waveAnimId = null;
let featureModel = null;
let currentInputMode = 'camera';
let currentImageSource = null; // 'camera' or 'upload'
let isDiagnosing = false;

const VALIDATION_CONFIG = {
    referenceThreshold: 0.50, //was 0.68
    referenceMinMargin: 0.04, //was 0.08
    referenceTopK: 3, //was 5
    minImageWidth: 128,
    minImageHeight: 128,
    defaultErrorMessage: 'This does not appear to be a supported crop leaf. Please upload a clear image of Corn, Cotton, Mango, or Potato leaf.\nیہ کسی سپورٹ شدہ فصل کے پتے جیسا نہیں لگتا۔ براہِ کرم مکئی، کپاس، آم یا آلو کے پتے کی واضح تصویر اپ لوڈ کریں۔'
};

const UI_TEXT = {
    supportUrdu: 'یہ نظام فی الحال صرف مکئی، کپاس، آم اور آلو کو سپورٹ کرتا ہے۔',
    errors: {
        default: 'This does not appear to be a supported crop leaf. Please upload a clear image of Corn, Cotton, Mango, or Potato leaf.\nیہ کسی سپورٹ شدہ فصل کے پتے جیسا نہیں لگتا۔ براہِ کرم مکئی، کپاس، آم یا آلو کے پتے کی واضح تصویر اپ لوڈ کریں۔',
        unclear: 'Image is too small or unclear. Please upload a clearer image of a single leaf.\nتصویر بہت چھوٹی یا غیر واضح ہے۔ براہِ کرم ایک واضح پتے کی تصویر اپ لوڈ کریں۔',
        referenceMissing: 'Reference bank is not loaded. Please refresh the page or contact support.\nریفرنس بینک لوڈ نہیں ہوا۔ براہِ کرم صفحہ دوبارہ کھولیں یا سپورٹ سے رابطہ کریں۔',
        referenceEmpty: 'The reference bank is empty. Please rebuild or load the reference bank.\nریفرنس بینک خالی ہے۔ براہِ کرم اسے دوبارہ بنائیں یا لوڈ کریں۔',
        ambiguous: 'Could not identify the crop type clearly. Please upload a clearer image of Corn, Cotton, Mango, or Potato leaf.\nفصل کی قسم واضح طور پر پہچانی نہیں جا سکی۔ براہِ کرم مکئی، کپاس، آم یا آلو کے پتے کی واضح تصویر اپ لوڈ کریں۔'
    }
};

const FEATURE_MODEL_PATH = '/static/models/feature_vector/model.json';

async function loadFeatureModel() {
    if (featureModel) return featureModel;
    try {
        featureModel = await tf.loadLayersModel(FEATURE_MODEL_PATH);
    } catch (e) {
        console.error('Failed to load feature model:', e);
        featureModel = null;
    }
    return featureModel;
}

function normalizeVector(vec) {
    if (!Array.isArray(vec) || vec.length === 0) return [];
    const norm = Math.sqrt(vec.reduce((sum, value) => sum + value * value, 0)) + 1e-10;
    return vec.map(value => value / norm);
}

function cosineSimilarity(a, b) {
    if (!a || !b || a.length !== b.length || a.length === 0) return -1;
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        na += a[i] * a[i];
        nb += b[i] * b[i];
    }
    return dot / ((Math.sqrt(na) * Math.sqrt(nb)) + 1e-10);
}

function averageTopKSimilarities(values, k) {
    const sorted = [...values].sort((a, b) => b - a);
    const count = Math.min(k, sorted.length);
    if (count === 0) return -1;
    return sorted.slice(0, count).reduce((sum, value) => sum + value, 0) / count;
}

function summarizeReferenceBank(bank) {
    if (!bank || typeof bank !== 'object') return { total: 0, crops: [] };
    return {
        total: Object.entries(bank).reduce((sum, [, items]) => sum + (Array.isArray(items) ? items.length : 0), 0),
        crops: Object.entries(bank).map(([crop, items]) => ({
            crop,
            count: Array.isArray(items) ? items.length : 0
        }))
    };
}

function buildValidationResult({ pass, bestScore, bestCrop, reason, details }) {
    return { pass, bestScore, bestCrop, reason, details };
}

function formatValidationError(validation) {
    if (!validation || validation.pass) {
        return UI_TEXT.errors.default;
    }
    switch (validation.reason) {
        case 'no_reference_bank':
            return UI_TEXT.errors.referenceMissing;
        case 'empty_reference_bank':
            return UI_TEXT.errors.referenceEmpty;
        case 'low_best_similarity':
            return UI_TEXT.errors.default;
        case 'ambiguous_crop_match':
            return UI_TEXT.errors.ambiguous;
        case 'validation_error':
        default:
            return UI_TEXT.errors.default;
    }
}

async function getImageEmbedding(imgEl) {
    const model = await loadFeatureModel();
    if (!model) {
        console.error('[DEBUG] Feature model failed to load');
        throw new Error('Feature model not available');
    }

    let embTensor = null;
    try {
        embTensor = tf.tidy(() => {
            const x = tf.browser.fromPixels(imgEl)
                .resizeBilinear([224, 224])
                .toFloat()
                .div(255.0)
                .expandDims(0);
            return model.predict(x);
        });
        const arr = Array.from(await embTensor.data());
        const normalized = normalizeVector(arr);
        console.log(`[DEBUG] Feature embedding: raw dim=${arr.length}, normalized dim=${normalized.length}`);
        return normalized;
    } finally {
        if (embTensor) embTensor.dispose();
    }
}

function normalizeReferenceBankStructure(rawBank) {
    const diagnostic = {
        rawShape: null,
        normalizedCount: 0,
        perCrop: {},
        dimensionality: null,
        warnings: [],
        errors: []
    };

    if (!rawBank || typeof rawBank !== 'object') {
        diagnostic.errors.push('Reference bank is not an object');
        console.error('[DEBUG] Reference bank structure error:', diagnostic.errors[0]);
        return { normalized: {}, diagnostic };
    }

    diagnostic.rawShape = Object.entries(rawBank).map(([crop, items]) => ({
        crop,
        type: Array.isArray(items) ? 'array' : typeof items,
        count: Array.isArray(items) ? items.length : 0,
        sampleType: Array.isArray(items) && items.length > 0 ? Array.isArray(items[0]) ? 'array' : typeof items[0] : 'N/A'
    }));

    console.log('[DEBUG] Raw reference bank shape:', diagnostic.rawShape);

    const normalized = {};

    for (const [crop, items] of Object.entries(rawBank)) {
        if (!Array.isArray(items)) {
            diagnostic.warnings.push(`Crop "${crop}" is not an array; skipping.`);
            normalized[crop] = [];
            continue;
        }

        const cropEmbeddings = [];
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            let embedding = null;

            if (Array.isArray(item)) {
                embedding = item;
            } else if (item && typeof item === 'object' && Array.isArray(item.embedding)) {
                embedding = item.embedding;
            } else if (item && Array.isArray(item)) {
                embedding = item;
            }

            if (embedding && Array.isArray(embedding) && embedding.length > 0) {
                if (diagnostic.dimensionality === null) {
                    diagnostic.dimensionality = embedding.length;
                }
                if (embedding.length !== diagnostic.dimensionality) {
                    diagnostic.warnings.push(
                        `Crop "${crop}" item ${i}: embedding length ${embedding.length} !== expected ${diagnostic.dimensionality}`
                    );
                    continue;
                }
                cropEmbeddings.push(embedding);
            } else {
                diagnostic.warnings.push(
                    `Crop "${crop}" item ${i}: not a valid embedding array (type: ${typeof item}, length: ${item?.length || 'N/A'})`
                );
            }
        }

        normalized[crop] = cropEmbeddings;
        diagnostic.perCrop[crop] = {
            inputCount: items.length,
            usableCount: cropEmbeddings.length,
            discarded: items.length - cropEmbeddings.length
        };

        console.log(`[DEBUG] Crop "${crop}": ${cropEmbeddings.length}/${items.length} usable embeddings`);
    }

    const totalUsable = Object.values(diagnostic.perCrop).reduce((sum, c) => sum + c.usableCount, 0);
    if (totalUsable === 0) {
        diagnostic.errors.push('No usable embeddings found in reference bank after normalization');
        console.error('[DEBUG]', diagnostic.errors[0]);
    }

    if (diagnostic.warnings.length > 0) {
        console.warn(`[DEBUG] Normalization warnings (${diagnostic.warnings.length}):`, diagnostic.warnings);
    }

    return { normalized, diagnostic };
}

async function validateAgainstReferenceBank(imgEl) {
    const startTime = performance.now();

    if (!window.REFERENCE_BANK) {
        console.error('[DEBUG] window.REFERENCE_BANK is undefined');
        return buildValidationResult({
            pass: false,
            bestScore: -1,
            bestCrop: null,
            reason: 'no_reference_bank',
            details: { error: 'Reference bank not loaded' }
        });
    }

    const { normalized: normalizedBank, diagnostic: bankDiagnostic } = normalizeReferenceBankStructure(window.REFERENCE_BANK);

    if (bankDiagnostic.errors.length > 0) {
        console.error('[DEBUG] Reference bank normalization failed:', bankDiagnostic.errors);
        return buildValidationResult({
            pass: false,
            bestScore: -1,
            bestCrop: null,
            reason: 'empty_reference_bank',
            details: { diagnostic: bankDiagnostic }
        });
    }

    const totalUsable = Object.values(bankDiagnostic.perCrop).reduce((sum, c) => sum + c.usableCount, 0);
    if (totalUsable === 0) {
        console.error('[DEBUG] No usable embeddings in normalized bank');
        return buildValidationResult({
            pass: false,
            bestScore: -1,
            bestCrop: null,
            reason: 'empty_reference_bank',
            details: { diagnostic: bankDiagnostic }
        });
    }

    try {
        const emb = await getImageEmbedding(imgEl);
        console.log(`[DEBUG] Input image embedding dimension: ${emb.length}`);
        console.log(`[DEBUG] Reference bank expected dimension: ${bankDiagnostic.dimensionality}`);

        if (emb.length !== bankDiagnostic.dimensionality) {
            console.error(
                `[DEBUG] DIMENSION MISMATCH: input ${emb.length} !== bank ${bankDiagnostic.dimensionality}`
            );
            return buildValidationResult({
                pass: false,
                bestScore: -1,
                bestCrop: null,
                reason: 'validation_error',
                details: { error: 'Embedding dimension mismatch', input: emb.length, bank: bankDiagnostic.dimensionality }
            });
        }

        const cropScores = [];

        for (const [crop, embeddings] of Object.entries(normalizedBank)) {
            if (!Array.isArray(embeddings) || embeddings.length === 0) {
                cropScores.push({
                    crop,
                    score: -1,
                    similarities: [],
                    referenceCount: 0,
                    avgTopK: -1
                });
                continue;
            }

            const similarities = embeddings.map(ref => cosineSimilarity(emb, ref));
            const avgTopK = averageTopKSimilarities(similarities, VALIDATION_CONFIG.referenceTopK);

            cropScores.push({
                crop,
                score: avgTopK,
                similarities: similarities.sort((a, b) => b - a).slice(0, 3),
                referenceCount: embeddings.length,
                avgTopK
            });

            console.log(
                `[DEBUG] Crop "${crop}": top 3 scores = [${cropScores[cropScores.length - 1].similarities.map(s => s.toFixed(3)).join(', ')}], ` +
                `avg-top-${VALIDATION_CONFIG.referenceTopK} = ${avgTopK.toFixed(3)}`
            );
        }

        const sorted = [...cropScores].sort((a, b) => b.score - a.score);
        const best = sorted[0] || { crop: null, score: -1, referenceCount: 0 };
        const secondBest = sorted[1] || { crop: null, score: -1, referenceCount: 0 };
        const margin = best.score - secondBest.score;

        console.log('[DEBUG] Top 3 crop scores:', sorted.slice(0, 3).map(c => ({ crop: c.crop, score: c.score.toFixed(3) })));
        console.log(
            `[DEBUG] Best score: ${best.score.toFixed(3)}, ` +
            `Second best: ${secondBest.score.toFixed(3)}, ` +
            `Margin: ${margin.toFixed(3)}`
        );
        console.log(
            `[DEBUG] Thresholds => minScore: ${VALIDATION_CONFIG.referenceThreshold.toFixed(2)}, ` +
            `minMargin: ${VALIDATION_CONFIG.referenceMinMargin.toFixed(2)}`
        );

        const passScore = best.score >= VALIDATION_CONFIG.referenceThreshold;
        const passMargin = margin >= VALIDATION_CONFIG.referenceMinMargin;
        const pass = passScore && passMargin;

        let rejectReason = 'validated';
        if (!passScore) {
            rejectReason = 'low_best_similarity';
        } else if (!passMargin) {
            rejectReason = 'ambiguous_crop_match';
        }

        const elapsed = (performance.now() - startTime).toFixed(1);
        console.log(`[DEBUG] Validation complete (${elapsed}ms): ${pass ? 'PASS' : 'REJECT'} - reason: ${rejectReason}`);

        return buildValidationResult({
            pass,
            bestScore: best.score,
            bestCrop: best.crop,
            reason: pass ? 'validated' : rejectReason,
            details: {
                bankDiagnostic,
                inputEmbeddingDim: emb.length,
                cropScores,
                margin,
                passScore,
                passMargin,
                elapsedMs: elapsed
            }
        });
    } catch (err) {
        console.error('[DEBUG] Reference bank validation error:', err);
        return buildValidationResult({
            pass: false,
            bestScore: -1,
            bestCrop: null,
            reason: 'validation_error',
            details: { error: String(err) }
        });
    }
}

// ════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════
async function initSohanAgri() {
    const statusEl = document.getElementById('statusIndicator');
    const dotEl = document.getElementById('statusDot');

    try {
        await tf.setBackend('cpu');
        await tf.ready();
        classifier = await tf.loadGraphModel('/static/models/classifier/model.json');
        await loadFeatureModel();

        // Debug: Report reference bank state at startup
        if (window.REFERENCE_BANK) {
            const { normalized, diagnostic } = normalizeReferenceBankStructure(window.REFERENCE_BANK);
            const totalUsable = Object.values(diagnostic.perCrop).reduce((sum, c) => sum + c.usableCount, 0);
            console.log('[DEBUG] ════════════════════════════════════════════');
            console.log('[DEBUG] System Ready');
            console.log(`[DEBUG] Reference Bank State: ${totalUsable} usable embeddings, embedding dimension: ${diagnostic.dimensionality}`);
            if (diagnostic.perCrop) {
                Object.entries(diagnostic.perCrop).forEach(([crop, info]) => {
                    console.log(`[DEBUG]   ${crop}: ${info.usableCount}/${info.inputCount}`);
                });
            }
            console.log('[DEBUG] ════════════════════════════════════════════');
        } else {
            console.warn('[DEBUG] Reference bank not loaded at init time');
        }

        statusEl.innerText = 'System Ready';
        dotEl.classList.add('ready');
        bindFileUpload();
        startWebcam();
    } catch (e) {
        statusEl.innerText = 'Engine Error';
        dotEl.classList.add('error');
        console.error('[DEBUG] Init error:', e);
    }
}

// ════════════════════════════════════════════
// CAMERA
// ════════════════════════════════════════════
async function startWebcam() {
    const video = document.getElementById('webcam');
    try {
        stopWebcam();
        videoStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = videoStream;
        video.onloadedmetadata = () => video.play();
        video.classList.remove('hidden');
        document.getElementById('frozenFrame').classList.add('hidden');
    } catch (e) {
        console.error('Camera error:', e);
    }
}

function stopWebcam() {
    if (videoStream) {
        videoStream.getTracks().forEach(t => t.stop());
        videoStream = null;
    }
}

// ════════════════════════════════════════════
// MODE SWITCH
// ════════════════════════════════════════════
window.showMode = function (mode) {
    currentInputMode = mode;
    resetResultsUI();

    const camBtn = document.getElementById('camToggle');
    const fileBtn = document.getElementById('fileToggle');
    const fileInput = document.getElementById('fileInput');

    if (mode === 'camera') {
        camBtn.classList.add('active');
        fileBtn.classList.remove('active');

        currentImageSource = null;
        if (fileInput) fileInput.value = '';
        resetInput();
    } else {
        fileBtn.classList.add('active');
        camBtn.classList.remove('active');

        stopWebcam();
        currentImageSource = null;

        if (fileInput) {
            fileInput.value = '';
            fileInput.click();
        }
    }
};

// ════════════════════════════════════════════
// FILE UPLOAD
// ════════════════════════════════════════════
function bindFileUpload() {
    const fileInput = document.getElementById('fileInput');

    fileInput.addEventListener('change', function () {
        const file = this.files[0];
        if (!file) return;

        resetResultsUI();
        stopWebcam();
        currentInputMode = 'file';
        currentImageSource = 'upload';

        const processingOverlay = document.getElementById('processingOverlay');
        const loader = document.getElementById('analysisLoader');
        const vf = document.getElementById('viewfinder');
        const img = document.getElementById('frozenFrame');
        const preview = document.getElementById('previewImage');
        const webcam = document.getElementById('webcam');

        if (processingOverlay) processingOverlay.classList.add('hidden');
        if (loader) loader.classList.add('hidden');
        if (vf) {
            vf.classList.remove('scanning');
            vf.classList.remove('live');
        }

        img.classList.add('hidden');
        img.removeAttribute('src');
        preview.removeAttribute('src');
        webcam.classList.add('hidden');

        const reader = new FileReader();
        reader.onload = (e) => {
            img.onload = () => {
                img.classList.remove('hidden');
                toggleButtons(true);
            };

            img.src = e.target.result;
            preview.src = e.target.result;
        };

        reader.readAsDataURL(file);
    });
}

// ════════════════════════════════════════════
// BUTTON HELPERS
// ════════════════════════════════════════════
function toggleButtons(hasImage) {
    document.getElementById('btnCapture').classList.toggle('hidden', hasImage);
    document.getElementById('btnAnalyze').classList.toggle('hidden', !hasImage);
    document.getElementById('btnRetake').classList.toggle('hidden', !hasImage);
}

function setAnalyzeLoading(isLoading) {
    const btn = document.getElementById('btnAnalyze');
    if (!btn) return;

    const en = btn.querySelector('.sa-bi-en');
    const ur = btn.querySelector('.sa-bi-ur');

    if (isLoading) {
        btn.classList.add('loading');
        btn.disabled = true;
        if (en) en.innerText = 'Analyzing...';
        if (ur) ur.innerText = 'تجزیہ جاری ہے';
    } else {
        btn.classList.remove('loading');
        btn.disabled = false;
        if (en) en.innerText = 'Run Diagnosis';
        if (ur) ur.innerText = 'تشخیص شروع کریں';
    }
}

// ════════════════════════════════════════════
// CAPTURE
// ════════════════════════════════════════════
window.capturePhoto = function () {
    const video = document.getElementById('webcam');
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);

    const imgData = canvas.toDataURL('image/jpeg');
    document.getElementById('frozenFrame').src = imgData;
    document.getElementById('previewImage').src = imgData;
    document.getElementById('webcam').classList.add('hidden');
    document.getElementById('frozenFrame').classList.remove('hidden');
    document.getElementById('viewfinder').classList.remove('live');

    currentInputMode = 'camera';
    currentImageSource = 'camera';

    toggleButtons(true);
    stopWebcam();
};

// ════════════════════════════════════════════
// RESET
// ════════════════════════════════════════════
function resetResultsUI() {
    const results = document.getElementById('actualResults');
    const placeholder = document.getElementById('placeholder');
    const errorBox = document.getElementById('errorBox');
    const loader = document.getElementById('analysisLoader');
    const processingOverlay = document.getElementById('processingOverlay');
    const vf = document.getElementById('viewfinder');

    results.classList.add('hidden');
    placeholder.classList.remove('hidden');
    errorBox.classList.add('hidden');
    loader.classList.add('hidden');
    processingOverlay?.classList.add('hidden');

    if (vf) {
        vf.classList.remove('scanning');
    }

    setAnalyzeLoading(false);
    document.body.style.overflow = 'auto';

    stopWave();
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }
}

window.resetInput = function () {
    resetResultsUI();
    toggleButtons(false);

    const img = document.getElementById('frozenFrame');
    const preview = document.getElementById('previewImage');
    const webcam = document.getElementById('webcam');
    const fileInput = document.getElementById('fileInput');
    const vf = document.getElementById('viewfinder');

    img.src = '';
    preview.src = '';
    img.classList.add('hidden');

    if (currentImageSource === 'upload' || currentInputMode === 'file') {
        currentImageSource = null;
        if (fileInput) {
            fileInput.value = '';
            webcam.classList.add('hidden');
            vf.classList.remove('scanning');
            vf.classList.remove('live');
            fileInput.click();
        }
        return;
    }

    currentImageSource = null;
    if (fileInput) fileInput.value = '';
    vf.classList.add('live');
    startWebcam();
};

// ════════════════════════════════════════════
// INFERENCE
// ════════════════════════════════════════════
function calculateEntropy(probs) {
    return -probs.reduce((sum, p) => {
        return sum + (p > 0 ? p * Math.log2(p) : 0);
    }, 0);
}

function waitForNextPaint() {
    return new Promise(resolve => {
        requestAnimationFrame(() => {
            requestAnimationFrame(resolve);
        });
    });
}

function waitForImageReady(img) {
    return new Promise((resolve, reject) => {
        if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
        }

        const onLoad = () => {
            cleanup();
            resolve();
        };

        const onError = () => {
            cleanup();
            reject(new Error('Image failed to load'));
        };

        const cleanup = () => {
            img.removeEventListener('load', onLoad);
            img.removeEventListener('error', onError);
        };

        img.addEventListener('load', onLoad, { once: true });
        img.addEventListener('error', onError, { once: true });
    });
}

window.triggerInference = async function () {
    const loader = document.getElementById('analysisLoader');
    const errorBox = document.getElementById('errorBox');
    const errorTxt = document.getElementById('errorText');
    const vf = document.getElementById('viewfinder');
    const processingOverlay = document.getElementById('processingOverlay');
    const placeholder = document.getElementById('placeholder');
    const resultsEl = document.getElementById('actualResults');
    const img = document.getElementById('frozenFrame');

    if (isDiagnosing) return;
    isDiagnosing = true;

    console.log('[DEBUG] ════════════════════════════════════════════');
    console.log('[DEBUG] triggerInference started');

    loader.classList.remove('hidden');
    processingOverlay?.classList.remove('hidden');
    vf.classList.add('scanning');
    setAnalyzeLoading(true);
    document.body.style.overflow = 'hidden';

    placeholder.classList.add('hidden');
    resultsEl.classList.add('hidden');
    errorBox.classList.add('hidden');

    await waitForNextPaint();

    let tensor = null;

    try {
        await waitForImageReady(img);
        await waitForNextPaint();

        console.log('[DEBUG] Gate 1 (pre-flight): Image completeness and minimum size');
        if (!img.complete) {
            console.log('[DEBUG] REJECTED: Image is not loaded or is broken');
            throw UI_TEXT.errors.unclear;
        }

        if (img.naturalWidth < VALIDATION_CONFIG.minImageWidth || img.naturalHeight < VALIDATION_CONFIG.minImageHeight) {
            console.log(`[DEBUG] REJECTED: Image too small (${img.naturalWidth}x${img.naturalHeight}, min: ${VALIDATION_CONFIG.minImageWidth}x${VALIDATION_CONFIG.minImageHeight})`);
            throw UI_TEXT.errors.unclear;
        }

        console.log(`[DEBUG] PASS: Image is ${img.naturalWidth}x${img.naturalHeight}, complete and above minimum size`);

        console.log('[DEBUG] Gate 2 (PRIMARY): Reference bank similarity validation');
        const validation = await validateAgainstReferenceBank(img);

        if (!validation.pass) {
            console.log(`[DEBUG] REJECTED at Gate 2: ${validation.reason}`);
            throw formatValidationError(validation);
        }

        console.log(`[DEBUG] PASS: Reference bank validation passed (bestCrop: ${validation.bestCrop}, score: ${validation.bestScore.toFixed(3)}, margin: ${validation.details.margin.toFixed(3)})`);

        await waitForNextPaint();

        tensor = tf.tidy(() =>
            tf.browser.fromPixels(img)
                .resizeNearestNeighbor([224, 224])
                .toFloat()
                .expandDims(0)
        );

        console.log('[DEBUG] Gate 3 (secondary informational): Crop classification');
        const cropRes = Array.from(await classifier.predict(tensor).data());
        const maxProb = Math.max(...cropRes);
        const cropName = CROP_LABELS[cropRes.indexOf(maxProb)] || 'Unknown';
        console.log(`[DEBUG] Classifier result: crop=${cropName}, confidence=${maxProb.toFixed(3)} (informational only, not used for rejection)`);

        console.log('[DEBUG] Disease classification');
        if (!modelCache[cropName]) {
            modelCache[cropName] = await tf.loadGraphModel(DISEASE_CONFIG[cropName].path);
        }

        const disTensor = tf.tidy(() => tensor.div(255));
        const disRes = Array.from(await modelCache[cropName].predict(disTensor).data());
        disTensor.dispose();

        const disMax = Math.max(...disRes);
        const labels = DISEASE_CONFIG[cropName].labels;
        const disease = labels[disRes.indexOf(disMax)];
        const scores = disRes.map(s => (s * 100).toFixed(1));

        console.log(`[DEBUG] Disease result: crop=${cropName}, disease=${disease}, confidence=${(disMax * 100).toFixed(1)}%`);
        console.log('[DEBUG] ════════════════════════════════════════════');
        console.log('[DEBUG] DIAGNOSIS COMPLETE - user can see results');

        updateUI(cropName, disease, scores, labels);

    } catch (err) {
        console.error('[DEBUG] REJECTED: User-facing error:', err);
        console.log('[DEBUG] ════════════════════════════════════════════');

        errorTxt.innerText = String(err);
        placeholder.classList.add('hidden');
        resultsEl.classList.add('hidden');
        errorBox.classList.remove('hidden');
        errorBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

    } finally {
        isDiagnosing = false;
        if (tensor) tf.dispose(tensor);
        loader.classList.add('hidden');
        vf.classList.remove('scanning');
        processingOverlay?.classList.add('hidden');
        setAnalyzeLoading(false);
        document.body.style.overflow = 'auto';
    }
};
// ════════════════════════════════════════════
// UI UPDATE + AUTO-SCROLL
// ════════════════════════════════════════════
function updateUI(crop, disease, scores, labels) {
    document.getElementById('placeholder').classList.add('hidden');

    const resultsEl = document.getElementById('actualResults');
    resultsEl.classList.remove('hidden');

    const urCrop = URDU_MAP[normalizeKey(crop)] || crop;
    const urDisease = URDU_MAP[normalizeKey(disease)] || disease;

    document.getElementById('resCrop').innerText = crop;
    document.getElementById('resCropUr').innerText = urCrop;

    const diseaseEl = document.getElementById('resDisease');
    diseaseEl.innerText = disease;
    diseaseEl.className = 'sa-disease-name' + (normalizeKey(disease).includes('healthy') ? ' healthy' : '');

    document.getElementById('resDiseaseUr').innerText = urDisease;

    const info = KNOWLEDGE_BASE[disease] || KNOWLEDGE_BASE['Healthy'];

    const cleanPrev = info.ur.prevention.replace(/\n/g, '۔ ');
    const cleanTreat = info.ur.treatment.replace(/\n/g, '۔ ');

    window.fullUrduReport = normalizeKey(disease).includes('healthy')
        ? `یہ ${urCrop} کا پودا صحت مند ہے۔ ${cleanPrev}۔ ${cleanTreat}`
        : `یہ ${urCrop} کے پودے کا پتا ہے۔ بیماری ${urDisease} ہے۔ ${cleanPrev}۔ ${cleanTreat}`;

    document.getElementById('treatmentGrid').innerHTML =
        buildCard('prev', 'ur', 'بچاؤ', info.ur.prevention, true) +
        buildCard('cure', 'ur', 'علاج', info.ur.treatment, true) +
        buildCard('prev', 'en', 'Prevention', info.en.prevention, false) +
        buildCard('cure', 'en', 'Treatment', info.en.treatment, false);

    requestAnimationFrame(() => {
        resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

// ════════════════════════════════════════════
// TREATMENT CARD BUILDER
// ════════════════════════════════════════════
function buildCard(type, lang, title, text, isUrdu) {
    const items = text.split(/[\n;]+/).map(s => s.trim()).filter(Boolean);

    const listClass = (isUrdu ? 'sa-list-ur' : 'sa-list') + (type === 'cure' ? ' cure' : '');
    const listItems = items.map(item => `<li><span class="dot"></span><span>${item}</span></li>`).join('');

    const prevIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    const cureIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4M16 2v4M3 10h18M3 6a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6z"/><path d="M12 14v4M10 16h4"/></svg>`;

    return `
    <div class="sa-treat-card">
      <div class="sa-treat-head ${type}">
        <span class="sa-treat-hl ${type}">${type === 'prev' ? prevIcon : cureIcon} ${title}</span>
        <span class="sa-lang-tag ${lang}">${lang === 'en' ? 'EN' : 'UR'}</span>
      </div>
      <div class="sa-treat-body">
        <ul class="${listClass}">${listItems}</ul>
      </div>
    </div>`;
}

// ════════════════════════════════════════════
// AUDIO
// ════════════════════════════════════════════
window.speakIn = async function () {
    if (!window.fullUrduReport) return;
    if (currentAudio) currentAudio.pause();

    try {
        const res = await fetch('/get_audio', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: window.fullUrduReport })
        });
        const data = await res.json();

        currentAudio = new Audio(data.audio_url + '?t=' + Date.now());
        currentAudio.play();
        startWave();

        currentAudio.addEventListener('ended', stopWave, { once: true });
        currentAudio.addEventListener('pause', stopWave, { once: true });
    } catch (e) {
        console.error('Audio error:', e);
    }
};

window.controlAudio = function (action) {
    if (!currentAudio) return;
    if (action === 'pause') { currentAudio.pause(); stopWave(); }
    if (action === 'resume') {
        currentAudio.play();
        startWave();
        currentAudio.addEventListener('ended', stopWave, { once: true });
    }
    if (action === 'stop') {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
        stopWave();
    }
};

// ════════════════════════════════════════════
// WAVE ANIMATION — starts/stops precisely
// ════════════════════════════════════════════
function startWave() {
    const waveEl = document.getElementById('audioWave');
    if (!waveEl) return;
    waveEl.classList.add('playing');
    const bars = waveEl.querySelectorAll('.sa-wave-bar');
    stopWave();

    let last = 0;
    function tick(ts) {
        if (ts - last > 85) {
            bars.forEach(b => { b.style.height = (4 + Math.random() * 18) + 'px'; });
            last = ts;
        }
        waveAnimId = requestAnimationFrame(tick);
    }
    waveAnimId = requestAnimationFrame(tick);
}

function stopWave() {
    if (waveAnimId) { cancelAnimationFrame(waveAnimId); waveAnimId = null; }
    const waveEl = document.getElementById('audioWave');
    if (!waveEl) return;
    waveEl.classList.remove('playing');
    waveEl.querySelectorAll('.sa-wave-bar').forEach(b => b.style.height = '4px');
}

// ════════════════════════════════════════════
// BOOT
// ════════════════════════════════════════════
initSohanAgri();