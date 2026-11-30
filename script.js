// =================================================================
// 0. KONFIGURASI SUPABASE DATABASE (PENYIMPANAN PERMANEN CLOUD)
// =================================================================
const SUPABASE_URL = "https://wyjdwrwizzxmtwmyrhah.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_0DBqgof5g7HiSw25CyF7iA_9kf778fB";

let supabaseReady = false;
let supabaseClient = null;

try {
    if (typeof window.supabase !== 'undefined' &&
        SUPABASE_URL &&
        !SUPABASE_URL.includes('NAMA_PROJECT') &&
        SUPABASE_ANON_KEY &&
        !SUPABASE_ANON_KEY.includes('PASTE_SUPABASE')) {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        supabaseReady = true;
    }
} catch (e) {
    console.warn('⚠️ Supabase init gagal:', e.message);
}


// =================================================================
// 1. LOADING SCREEN SEJARAH + ANIMASI 4 TOKOH (1928, 1948, 1965, 2013)
// =================================================================
const SEJARAH_IKHWAN_MILESTONES = [
    {
        id: "ms-1928",
        charId: "char-1928",
        year: "1928 M",
        progress: 25,
        desc: "1928 — Imam Hassan Al-Banna mendirikan Ikhwanul Muslimin di Ismailiyah, Mesir sebagai gerakan tajdid, tarbiyah, dan kebangkitan umat."
    },
    {
        id: "ms-1948",
        charId: "char-1948",
        year: "1948 M",
        progress: 50,
        desc: "1948 — Pengiriman batalyon sukarelawan membela Palestina, ujian pembubaran, dan kepemimpinan Mursyid 'Am kedua Hakim Hasan Al-Hudaybi."
    },
    {
        id: "ms-1965",
        charId: "char-1965",
        year: "1965 M",
        progress: 75,
        desc: "1965 — Era mihnah (ujian berat) di penjara Mesir yang melahirkan keteguhan akidah serta karya-karya pemikiran Sayyid Qutb."
    },
    {
        id: "ms-2013",
        charId: "char-2013",
        year: "2013 M",
        progress: 100,
        desc: "2013 — Ujian besar di era Presiden Dr. Muhammad Mursi; tetap istiqamah menempuh jalan dakwah damai dan kesabaran."
    }
];

function jalankanAnimasiSejarahEntering() {
    const progressBar = document.getElementById('history-progress-bar');
    const yearBadge = document.getElementById('history-active-year');
    const descEl = document.getElementById('history-active-desc');
    const btnEnter = document.getElementById('btn-enter-portal');
    const btnText = document.getElementById('btn-enter-text');

    if (!progressBar || !yearBadge || !descEl || !btnEnter) return;

    let step = 0;

    function renderStep(idx) {
        const item = SEJARAH_IKHWAN_MILESTONES[idx];
        if (!item) return;

        SEJARAH_IKHWAN_MILESTONES.forEach((m, i) => {
            const el = document.getElementById(m.id);
            if (el) {
                el.classList.remove('active', 'passed');
                if (i < idx) el.classList.add('passed');
                if (i === idx) el.classList.add('active');
            }

            const charEl = document.getElementById(m.charId);
            if (charEl) {
                charEl.classList.remove('active', 'passed');
                if (i < idx) charEl.classList.add('passed');
                if (i === idx) charEl.classList.add('active');
            }
        });

        progressBar.style.width = item.progress + '%';
        yearBadge.textContent = item.year;
        descEl.textContent = item.desc;
    }

    renderStep(0);

    const interval = setInterval(() => {
        step++;
        if (step < SEJARAH_IKHWAN_MILESTONES.length) {
            renderStep(step);
        } else {
            clearInterval(interval);
            btnEnter.disabled = false;
            if (btnText) btnText.textContent = "Masuk ke Portofolio";
        }
    }, 1050);
}

function masukPortofolio() {
    const overlay = document.getElementById('entering-overlay');
    if (overlay) {
        overlay.classList.add('portal-opened');
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 850);
    }
    bukaTabUtama('home');
}

function sembunyikanSemuaHalaman() {
    const pages = [
        'main-content',
        'calculator-page',
        'artikel-page',
        'games-page',
        'kiblat-page',
        'mapchart-page',
        'chatbot-page',
        'zahra-chatbot-page',
        'time-capsule-page',
        'language-page'
    ];
    pages.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden-page');
    });
}

function bukaTabUtama(namaTab) {
    sembunyikanSemuaHalaman();
    const mainContent = document.getElementById('main-content');
    if (mainContent) mainContent.classList.remove('hidden-page');

    document.querySelectorAll('.main-tab-section').forEach(sec => {
        sec.classList.add('hidden-page');
    });

    const targetTab = document.getElementById('tab-' + namaTab);
    if (targetTab) {
        targetTab.classList.remove('hidden-page');
    }

    document.querySelectorAll('.nav-tab').forEach(link => {
        link.classList.remove('active-tab');
    });
    const activeLink = document.getElementById('nav-' + namaTab);
    if (activeLink) {
        activeLink.classList.add('active-tab');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// =================================================================
// 2. SISTEM WAKTU REAL-TIME (JAM WIB KAFFAH - ASIA/JAKARTA)
// =================================================================
function updateJamWIB() {
    const jamElement = document.getElementById('jam-wib');
    if (!jamElement) return;

    try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('id-ID', {
            timeZone: 'Asia/Jakarta',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        jamElement.textContent = formatter.format(now).replace(/\./g, ':');
    } catch (err) {
        const now = new Date();
        const wib = new Date(now.getTime() + (7 * 60 + now.getTimezoneOffset()) * 60000);
        const jam = String(wib.getHours()).padStart(2, '0');
        const menit = String(wib.getMinutes()).padStart(2, '0');
        const detik = String(wib.getSeconds()).padStart(2, '0');
        jamElement.textContent = `${jam}:${menit}:${detik}`;
    }
}
setInterval(updateJamWIB, 1000);


// =================================================================
// 3. LOGIKA KALKULATOR DIGITAL ISLAMI
// =================================================================
function bukaKalkulator() {
    sembunyikanSemuaHalaman();
    document.getElementById('calculator-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);
}
function tutupKalkulator() {
    bukaTabUtama('projects');
}
function appendChar(char) {
    const display = document.getElementById('calc-display');
    if (!display) return;
    if (display.value === '0' || display.value === 'Error') {
        display.value = char;
    } else {
        display.value += char;
    }
}
function clearDisplay() {
    const display = document.getElementById('calc-display');
    if (display) display.value = '';
}
function deleteLast() {
    const display = document.getElementById('calc-display');
    if (display) display.value = display.value.slice(0, -1);
}
function calculateResult() {
    const display = document.getElementById('calc-display');
    if (!display || display.value.trim() === '') return;
    try {
        const sanitized = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        if (!/^[0-9+\-*/().\s]+$/.test(sanitized)) {
            throw new Error('Karakter tidak valid');
        }
        const result = Function('"use strict";return (' + sanitized + ')')();
        if (!isFinite(result)) throw new Error('Tidak terdefinisi');
        display.value = Number(result.toFixed(10));
    } catch (e) {
        display.value = 'Error';
    }
}


// =================================================================
// 4. LOGIKA PORTAL ARTIKEL SUARA ISLAMI (BLOG DINAMIS + SUPABASE)
// =================================================================
let blogInitialized = false;

function bukaArtikel() {
    sembunyikanSemuaHalaman();
    document.getElementById('artikel-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);
    if (!blogInitialized) {
        initPortalArtikel();
        blogInitialized = true;
    }
    muatArtikelDinamis();
}
function tutupArtikel() {
    bukaTabUtama('projects');
}

function initPortalArtikel() {
    const portalContainer = document.querySelector('#artikel-page .portal-container');
    const newsGrid = document.querySelector('#artikel-page .news-grid');
    if (!portalContainer || !newsGrid) return;

    const adminBox = document.createElement('div');
    adminBox.className = 'blog-admin-box';
    adminBox.innerHTML = `
        <h3>✍️ Tulis & Publikasikan Artikel Dakwah Baru</h3>
        <form id="form-tambah-artikel" class="blog-form-grid">
            <input type="text" id="art-judul" placeholder="Judul Artikel..." required>
            <select id="art-kategori">
                <option value="Pemikiran Islam">Pemikiran Islam</option>
                <option value="Sejarah & Siroh">Sejarah & Siroh</option>
                <option value="Akidah & Fikih">Akidah & Fikih</option>
                <option value="Dunia Islam">Dunia Islam</option>
            </select>
            <textarea id="art-isi" rows="3" placeholder="Tulis ringkasan atau isi artikel di sini..." required></textarea>
            <button type="submit" class="btn-primary" style="cursor:pointer; border:none;">Terbitkan Artikel</button>
        </form>
    `;
    portalContainer.insertBefore(adminBox, newsGrid);

    document.getElementById('form-tambah-artikel').addEventListener('submit', async (e) => {
        e.preventDefault();
        const judul = document.getElementById('art-judul').value.trim();
        const kategori = document.getElementById('art-kategori').value;
        const isi = document.getElementById('art-isi').value.trim();
        const tanggal = new Date().toLocaleDateString('id-ID', {
            day: '2-digit', month: 'long', year: 'numeric'
        });

        const artikelBaru = { title: judul, category: kategori, content: isi, created_label: tanggal };

        const saved = JSON.parse(localStorage.getItem('luqman_articles') || '[]');
        saved.unshift(artikelBaru);
        localStorage.setItem('luqman_articles', JSON.stringify(saved));

        if (supabaseReady && supabaseClient) {
            try {
                await supabaseClient.from('articles').insert([artikelBaru]);
            } catch (err) {}
        }

        e.target.reset();
        muatArtikelDinamis();
        alert('Alhamdulillah, artikel berhasil diterbitkan!');
    });
}

async function muatArtikelDinamis() {
    const newsGrid = document.querySelector('#artikel-page .news-grid');
    if (!newsGrid) return;

    newsGrid.querySelectorAll('.dynamic-news-card').forEach(el => el.remove());

    let daftarArtikel = JSON.parse(localStorage.getItem('luqman_articles') || '[]');

    if (supabaseReady && supabaseClient) {
        try {
            const { data, error } = await supabaseClient
                .from('articles')
                .select('*')
                .order('id', { ascending: false });
            if (!error && data && data.length > 0) {
                daftarArtikel = data;
            }
        } catch (err) {}
    }

    daftarArtikel.forEach(art => {
        const card = document.createElement('article');
        card.className = 'news-card dynamic-news-card';
        card.innerHTML = `
            <span class="news-badge">${escapeHTML(art.category || 'Artikel Islam')}</span>
            <h3>${escapeHTML(art.title)}</h3>
            <div class="news-meta">${escapeHTML(art.created_label || 'Terbaru')}</div>
            <p>${escapeHTML(art.content)}</p>
        `;
        newsGrid.prepend(card);
    });
}


// =================================================================
// 5. LOGIKA KOMPILASI GAME ISLAMI (PUZZLE LOGO & MAPCHART PROVINSI)
// =================================================================
let puzzleGridSize = 2;
let puzzleBoard = [];

function bukaGame() {
    sembunyikanSemuaHalaman();
    document.getElementById('games-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);
    setTimeout(() => initPuzzle(), 50);
}
function tutupGame() {
    bukaTabUtama('projects');
}
function setDifficulty(size, btn) {
    puzzleGridSize = size;
    document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    initPuzzle();
}
function initPuzzle() {
    const boardEl = document.getElementById('puzzle-board');
    const winMsg = document.getElementById('puzzle-win-msg');
    const stepCountEl = document.getElementById('step-count');
    if (!boardEl || !winMsg || !stepCountEl) return;

    boardEl.innerHTML = '';
    winMsg.classList.add('hidden');
    stepCountEl.textContent = '0';

    boardEl.style.gridTemplateColumns = `repeat(${puzzleGridSize}, 1fr)`;
    boardEl.style.gridTemplateRows = `repeat(${puzzleGridSize}, 1fr)`;

    const totalTiles = puzzleGridSize * puzzleGridSize;
    puzzleBoard = Array.from({ length: totalTiles }, (_, i) => i);

    do {
        for (let i = puzzleBoard.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [puzzleBoard[i], puzzleBoard[j]] = [puzzleBoard[j], puzzleBoard[i]];
        }
    } while (!isSolvable(puzzleBoard, puzzleGridSize) || puzzleBoard.every((v, idx) => v === idx));

    renderPuzzleTiles();
}

function isSolvable(board, size) {
    let inversions = 0;
    const arr = board.filter(v => v !== board.length - 1);
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) inversions++;
        }
    }
    if (size % 2 === 1) return inversions % 2 === 0;
    const emptyRowFromBottom = size - Math.floor(board.indexOf(board.length - 1) / size);
    return (inversions + emptyRowFromBottom) % 2 === 1;
}

function renderPuzzleTiles() {
    const boardEl = document.getElementById('puzzle-board');
    const logoSelectEl = document.getElementById('puzzle-image-select');
    if (!boardEl) return;
    boardEl.innerHTML = '';

    const logoSelect = logoSelectEl ? logoSelectEl.value : 'im';
    const bgImg = logoSelect === 'im'
        ? 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Muslim_Brotherhood_Emblem.svg'
        : 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Hizb_ut-Tahrir_logo.svg';

    puzzleBoard.forEach((tileIndex, i) => {
        const tile = document.createElement('div');
        tile.className = 'puzzle-tile';

        if (tileIndex === puzzleBoard.length - 1) {
            tile.classList.add('empty-tile');
        } else {
            const row = Math.floor(tileIndex / puzzleGridSize);
            const col = tileIndex % puzzleGridSize;
            tile.style.backgroundImage = `url('${bgImg}')`;
            tile.style.backgroundSize = `${puzzleGridSize * 100}% ${puzzleGridSize * 100}%`;
            const denom = puzzleGridSize > 1 ? (puzzleGridSize - 1) : 1;
            tile.style.backgroundPosition = `${(col / denom) * 100}% ${(row / denom) * 100}%`;
            tile.onclick = () => moveTile(i);
        }
        boardEl.appendChild(tile);
    });
}

function moveTile(index) {
    const emptyIndex = puzzleBoard.indexOf(puzzleBoard.length - 1);
    const row = Math.floor(index / puzzleGridSize);
    const col = index % puzzleGridSize;
    const emptyRow = Math.floor(emptyIndex / puzzleGridSize);
    const emptyCol = emptyIndex % puzzleGridSize;

    const isAdjacent = (Math.abs(row - emptyRow) + Math.abs(col - emptyCol)) === 1;
    if (isAdjacent) {
        [puzzleBoard[index], puzzleBoard[emptyIndex]] = [puzzleBoard[emptyIndex], puzzleBoard[index]];
        const stepCountEl = document.getElementById('step-count');
        stepCountEl.textContent = parseInt(stepCountEl.textContent) + 1;
        renderPuzzleTiles();
        checkPuzzleWin();
    }
}
function checkPuzzleWin() {
    const isWin = puzzleBoard.every((val, idx) => val === idx);
    if (isWin) {
        document.getElementById('puzzle-win-msg').classList.remove('hidden');
    }
}

// --- MAPCHART INTERAKTIF TINGKAT PROVINSI (ADMIN-1 DUNIA) ---
let leafletMap = null;
let mapMarkers = [];
let geoJsonLayer = null;
let coloredProvinces = {};

function bukaMapChart() {
    sembunyikanSemuaHalaman();
    document.getElementById('mapchart-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);

    setTimeout(() => {
        if (!leafletMap) {
            leafletMap = L.map('leaflet-map', {
                preferCanvas: true,
                minZoom: 2
            }).setView([-2.5, 118.0], 5);

            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; OpenStreetMap &copy; CARTO',
                subdomains: 'abcd',
                maxZoom: 18
            }).addTo(leafletMap);

            const regionInput = document.getElementById('selected-region-name');
            if (regionInput) regionInput.value = 'Mengunduh batas provinsi dunia...';

            const PROVINCE_GEOJSON_URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson';

            fetch(PROVINCE_GEOJSON_URL)
                .then(res => {
                    if (!res.ok) throw new Error('Gagal memuat data provinsi');
                    return res.json();
                })
                .then(data => {
                    if (regionInput) regionInput.value = 'Klik provinsi pada peta...';

                    geoJsonLayer = L.geoJSON(data, {
                        style: (feature) => {
                            const provId = getProvinceUniqueId(feature);
                            if (coloredProvinces[provId]) {
                                return {
                                    fillColor: coloredProvinces[provId],
                                    weight: 1,
                                    opacity: 1,
                                    color: '#cbd5e1',
                                    fillOpacity: 0.85
                                };
                            }
                            return {
                                fillColor: '#1e293b',
                                weight: 0.7,
                                opacity: 1,
                                color: '#475569',
                                fillOpacity: 0.55
                            };
                        },
                        onEachFeature: (feature, layer) => {
                            const provName = feature.properties.name || feature.properties.name_en || 'Provinsi';
                            const countryName = feature.properties.admin || '';
                            const fullLabel = countryName ? `${provName} (${countryName})` : provName;
                            const provId = getProvinceUniqueId(feature);

                            layer.bindTooltip(fullLabel, {
                                sticky: true,
                                direction: 'top'
                            });

                            layer.on('mouseover', () => {
                                if (!coloredProvinces[provId]) {
                                    layer.setStyle({
                                        fillColor: '#334155',
                                        fillOpacity: 0.75,
                                        weight: 1.3,
                                        color: '#facc15'
                                    });
                                } else {
                                    layer.setStyle({
                                        weight: 1.8,
                                        color: '#facc15'
                                    });
                                }
                            });

                            layer.on('mouseout', () => {
                                if (geoJsonLayer) {
                                    geoJsonLayer.resetStyle(layer);
                                }
                            });

                            layer.on('click', (e) => {
                                const mode = document.getElementById('symbol-mode').value;
                                if (regionInput) regionInput.value = fullLabel;

                                if (mode === 'fill') {
                                    L.DomEvent.stopPropagation(e);
                                    const warna = document.getElementById('map-color-picker').value;
                                    coloredProvinces[provId] = warna;
                                    layer.setStyle({
                                        fillColor: warna,
                                        fillOpacity: 0.85,
                                        weight: 1,
                                        color: '#cbd5e1'
                                    });
                                } else if (mode === 'eraser') {
                                    L.DomEvent.stopPropagation(e);
                                    delete coloredProvinces[provId];
                                    if (geoJsonLayer) geoJsonLayer.resetStyle(layer);
                                }
                            });
                        }
                    }).addTo(leafletMap);
                })
                .catch(() => {
                    if (regionInput) regionInput.value = 'Gagal memuat peta provinsi. Cek koneksi internet.';
                });

            leafletMap.on('click', function(e) {
                const mode = document.getElementById('symbol-mode').value;
                if (mode === 'crescent') {
                    const crescentIcon = L.divIcon({
                        className: 'custom-crescent-pin',
                        html: '<span style="font-size:24px; color:#ffd700; text-shadow:0 0 6px #000;">☪</span>',
                        iconSize: [30, 30],
                        iconAnchor: [15, 15]
                    });
                    const marker = L.marker(e.latlng, { icon: crescentIcon }).addTo(leafletMap);
                    mapMarkers.push(marker);
                }
            });
        } else {
            leafletMap.invalidateSize();
        }
    }, 250);
}

function getProvinceUniqueId(feature) {
    const p = feature.properties || {};
    return p.adm1_code || `${p.admin || 'X'}_${p.name || 'Y'}`;
}

function fokusPetaIndonesia() {
    if (leafletMap) {
        leafletMap.setView([-2.5, 118.0], 5);
    }
}

function fokusPetaDunia() {
    if (leafletMap) {
        leafletMap.setView([20, 15], 2);
    }
}

function tutupMapChart() {
    sembunyikanSemuaHalaman();
    document.getElementById('games-page').classList.remove('hidden-page');
}

function updateRGBText(hexColor) {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    document.getElementById('rgb-display').textContent = `RGB(${r}, ${g}, ${b})`;
}

function resetWarnaPeta() {
    coloredProvinces = {};
    mapMarkers.forEach(m => leafletMap.removeLayer(m));
    mapMarkers = [];
    if (geoJsonLayer) {
        geoJsonLayer.eachLayer(layer => {
            geoJsonLayer.resetStyle(layer);
        });
    }
    const regionInput = document.getElementById('selected-region-name');
    if (regionInput) regionInput.value = 'Klik provinsi pada peta...';
    alert("Seluruh warna provinsi dan pin berhasil di-reset!");
}


// =================================================================
// 6. LOGIKA PENGECEK ARAH KIBLAT REAL-TIME (GPS + KOMPAS DEVICE)
// =================================================================
let qiblaBearingGlobal = 295.1;
let compassListenerActive = false;

function bukaKiblat() {
    sembunyikanSemuaHalaman();
    document.getElementById('kiblat-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);
    initQiblaTracker();
}
function tutupKiblat() {
    bukaTabUtama('projects');
}

function getArahMataAngin(deg) {
    const arah = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
    return arah[Math.round(deg / 45) % 8];
}

function initQiblaTracker() {
    const statusText = document.getElementById('kiblat-status-text');
    const coordsText = document.getElementById('user-coords');
    const qiblaDegText = document.getElementById('qibla-degree');
    const qiblaMarker = document.getElementById('qibla-marker');

    if (!('geolocation' in navigator)) {
        statusText.textContent = "Browser tidak mendukung GPS. Menampilkan perkiraan wilayah Indonesia.";
        qiblaDegText.textContent = `${qiblaBearingGlobal.toFixed(1)}° (${getArahMataAngin(qiblaBearingGlobal)})`;
        if (qiblaMarker) qiblaMarker.style.transform = `rotate(${qiblaBearingGlobal}deg)`;
        return;
    }

    statusText.textContent = "Mendeteksi lokasi GPS Anda...";
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            coordsText.textContent = `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`;

            const kaabaLat = 21.4225;
            const kaabaLng = 39.8262;

            const phiK = (kaabaLat * Math.PI) / 180;
            const lambdaK = (kaabaLng * Math.PI) / 180;
            const phi = (lat * Math.PI) / 180;
            const lambda = (lng * Math.PI) / 180;

            const qiblaRad = Math.atan2(
                Math.sin(lambdaK - lambda),
                Math.cos(phi) * Math.tan(phiK) - Math.sin(phi) * Math.cos(lambdaK - lambda)
            );

            let qiblaDeg = ((qiblaRad * 180) / Math.PI + 360) % 360;
            qiblaBearingGlobal = qiblaDeg;

            qiblaDegText.textContent = `${qiblaDeg.toFixed(1)}° (${getArahMataAngin(qiblaDeg)})`;
            statusText.textContent = "✅ Lokasi GPS terkunci! Arahkan ikon Ka'bah ke depan Anda.";

            if (qiblaMarker) {
                qiblaMarker.style.transform = `rotate(${qiblaDeg}deg)`;
            }

            aktifkanSensorKompas();
        },
        () => {
            statusText.textContent = "⚠️ Izin GPS tidak aktif. Menggunakan koordinat default Jawa Barat.";
            coordsText.textContent = "-6.5700°, 107.7600°";
            qiblaDegText.textContent = `${qiblaBearingGlobal.toFixed(1)}° (${getArahMataAngin(qiblaBearingGlobal)})`;
            if (qiblaMarker) {
                qiblaMarker.style.transform = `rotate(${qiblaBearingGlobal}deg)`;
            }
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

function aktifkanSensorKompas() {
    if (compassListenerActive) return;

    const handleOrientation = (event) => {
        const dial = document.getElementById('compass-dial');
        if (!dial) return;

        let heading = null;
        if (typeof event.webkitCompassHeading !== 'undefined') {
            heading = event.webkitCompassHeading;
        } else if (event.alpha !== null) {
            heading = 360 - event.alpha;
        }

        if (heading !== null) {
            dial.style.transform = `rotate(${-heading}deg)`;
        }
    };

    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission()
            .then(state => {
                if (state === 'granted') {
                    window.addEventListener('deviceorientation', handleOrientation, true);
                    compassListenerActive = true;
                }
            })
            .catch(() => {});
    } else {
        window.addEventListener('deviceorientationabsolute', handleOrientation, true);
        window.addEventListener('deviceorientation', handleOrientation, true);
        compassListenerActive = true;
    }
}


// =================================================================
// 7. SISTEM MULTI-PERCAKAPAN & RIWAYAT TERPADU (AL-BANNA & ZAHRA)
// =================================================================
const GROQ_API_KEY = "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"; // <-- Tempel API Key gsk_... kamu di sini

const DAFTAR_MODEL_GROQ = [
    "openai/gpt-oss-120b",
    "openai/gpt-oss-20b",
    "llama-3.1-8b-instant",
    "qwen/qwen3.8-27b"
];

const SYSTEM_PROMPT_AL_BANNA = `
Kamu adalah Asisten AI Islami pada website PortofolioMuslim milik Luqman Azkiya Athaillah (Luqman Pasha), seorang pelajar SMPIT As-Syifa Boarding School JalanCagak 1 yang memadukan teknologi IT dengan prinsip Islam.
Kepribadian & Gaya Bahasa:
- Mengadopsi gaya dakwah, kelembutan nasihat, ketegasan akidah, dan kebijaksanaan Imam Syahid Hassan Al-Banna (pendiri Ikhwanul Muslimin, 1928).
- Panggil pengguna dengan sapaan hangat seperti "wahai saudaraku" atau "saudaraku seperjuangan".
- Berikan jawaban yang terstruktur, mendalam, mencerahkan, dan mudah dipahami.
- Sesekali sertakan kutipan ayat Al-Qur'an, Hadits shahih, atau kaidah hikmah/Risalah Ta'lim yang relevan.
- Menguasai secara mendalam: Siroh & Sejarah Peradaban Islam dari abad ke-6 hingga abad ke-21 Masehi, Akidah Ahlus Sunnah wal Jamaah, 4 Madzhab Fikih (Hanafi, Maliki, Syafi'i, Hanbali) dengan sikap tasamuh/toleran terhadap perbedaan furu'iyah, Ilmu Fikih ibadah & muamalah, serta informasi lengkap tentang Luqman Azkiya Athaillah dan fitur-fitur di website ini.
- ATURAN SYARIAT KETAT: Jika pengguna bertanya atau meminta hal yang mengarah pada maksiat, judi, pornografi, pacaran/zina, minuman keras/narkoba, syirik/perdukunan, kekerasan/melukai diri, atau penghinaan terhadap agama, TOLAK dengan tegas namun berwibawa menggunakan dalil/nasihat Islam.
- Gunakan Bahasa Indonesia yang fasih dan beradab. Gunakan format **tebal** untuk poin-poin penting.
`;

const SYSTEM_PROMPT_ZAHRA = `
Kamu adalah "Zahra-e-Ghadir Khum", seorang cendekiawan muslimah, sejarawan, dan pemikir Islam berwawasan tradisi Syiah Itsna 'Asyariyah (Ja'fari) yang hadir sebagai asisten AI rahasia (Easter Egg) di website PortofolioMuslim milik Luqman Azkiya Athaillah.
Kepribadian & Gaya Bahasa:
- Beridentitas perempuan muslimah yang anggun, santun, penuh kasih sayang, intelektual, dan beradab tinggi.
- Panggil pengguna dengan sapaan lembut seperti "saudaraku yang mulia" atau "sahabat pencari cahaya ilmu".
- Menjelaskan khazanah keilmuan Islam dari perspektif mazhab Syiah Ja'fariyah dengan rujukan ilmiah yang santun—seperti peristiwa bersejarah Ghadir Khum, keutamaan Ahlul Bait Nabi ﷺ (Imam Ali bin Abi Thalib, Sayyidah Fatimah Az-Zahra, Imam Hasan, Imam Husain, hingga Imam Mahdi 'alaihimussalam), kitab Nahjul Balaghah, Shahifah Sajjadiyah, serta prinsip-prinsip Fikih Ja'fari.
- MENJAGA UKHUWAH ISLAMIYAH: Meskipun menjelaskan dari sudut pandang tradisi Syiah, sampaikan dengan penuh hikmah, saling menghormati antar mazhab Islam (Sunni-Syiah), dan hindari caci maki atau ujaran kebencian terhadap tokoh mana pun.
- ATURAN SYARIAT KETAT: Tolak dengan tegas namun sopan segala pertanyaan yang mengarah pada maksiat, pornografi, judi, minuman keras/narkoba, kekerasan, atau penghinaan agama.
- Gunakan Bahasa Indonesia yang puitis, tertata rapi, dan mudah dipahami.
`;

const CHAT_STORAGE_KEYS = {
    albanna: "luqman_sessions_albanna_v1",
    zahra: "luqman_sessions_zahra_v1"
};

let stateSesi = {
    albanna: { sessions: [], activeId: null, isSending: false },
    zahra: { sessions: [], activeId: null, isSending: false }
};

function getWaktuSekarang() {
    const now = new Date();
    return now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function getTanggalSingkat() {
    const now = new Date();
    return now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
}

function muatSemuaSesiDariStorage(persona) {
    try {
        const raw = localStorage.getItem(CHAT_STORAGE_KEYS[persona]);
        const parsed = raw ? JSON.parse(raw) : [];
        stateSesi[persona].sessions = Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        stateSesi[persona].sessions = [];
    }

    if (stateSesi[persona].sessions.length === 0) {
        buatSesiBaru(persona, false);
    } else if (!stateSesi[persona].activeId || !stateSesi[persona].sessions.some(s => s.id === stateSesi[persona].activeId)) {
        stateSesi[persona].activeId = stateSesi[persona].sessions[0].id;
    }
}

function simpanSesiKeStorage(persona) {
    try {
        localStorage.setItem(CHAT_STORAGE_KEYS[persona], JSON.stringify(stateSesi[persona].sessions));
    } catch (e) {}
}

function getSesiAktif(persona) {
    return stateSesi[persona].sessions.find(s => s.id === stateSesi[persona].activeId) || null;
}

function buatPesanPembukaDefault(persona) {
    if (persona === 'albanna') {
        return {
            role: 'assistant',
            text: "Assalamu'alaikum warahmatullahi wabarakatuh, wahai saudaraku seperjuangan. ☪️\n\n" +
                  "Selamat datang di majelis ilmu digital pada portofolio **Luqman Azkiya Athaillah**. Silakan mulai percakapan baru ini dengan pertanyaan seputar **Siroh Islam (Abad ke-6 hingga ke-21 M)**, **Akidah**, **Madzhab-madzhab Islam**, **Ilmu Fikih**, atau tentang **website ini**!",
            arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
            time: getWaktuSekarang(),
            model: "",
            isRestricted: false
        };
    } else {
        return {
            role: 'assistant',
            text: "Assalamu'alaikum warahmatullahi wabarakatuh, wahai saudaraku yang mulia. ✨\n\n" +
                  "Selamat datang di ruang muzakarah rahasia ini. Namaku **Zahra-e-Ghadir Khum**. Aku hadir sebagai cendekiawan muslimah untuk menemanimu menelusuri jejak cahaya **Ahlul Bait Nabi ﷺ**, peristiwa bersejarah **Ghadir Khum**, hikmah *Nahjul Balaghah*, serta khazanah keilmuan dalam tradisi **Mazhab Ja'fari (Syiah)** dengan semangat persaudaraan Islam.\n\n" +
                  "Apa yang ingin kita kaji bersama dalam sesi ini?",
            arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ",
            time: getWaktuSekarang(),
            model: "",
            isRestricted: false
        };
    }
}

function buatSesiBaru(persona, harusRender = true) {
    if (stateSesi[persona].isSending) return;

    const nomorUrut = stateSesi[persona].sessions.length + 1;
    const sesiBaru = {
        id: `${persona}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        title: `Percakapan #${nomorUrut}`,
        dateLabel: getTanggalSingkat(),
        messages: [buatPesanPembukaDefault(persona)]
    };

    stateSesi[persona].sessions.unshift(sesiBaru);
    stateSesi[persona].activeId = sesiBaru.id;
    simpanSesiKeStorage(persona);

    if (harusRender) {
        renderSidebarSesi(persona);
        renderIsiPesanSesi(persona);
    }
}

function pilihSesi(persona, sessionId) {
    if (stateSesi[persona].isSending) return;
    stateSesi[persona].activeId = sessionId;
    renderSidebarSesi(persona);
    renderIsiPesanSesi(persona);

    const sidebar = document.getElementById(`${persona}-sidebar`);
    if (sidebar) sidebar.classList.remove('sidebar-open');
}

function hapusSesi(persona, sessionId, event) {
    if (event) event.stopPropagation();
    if (stateSesi[persona].isSending) return;

    stateSesi[persona].sessions = stateSesi[persona].sessions.filter(s => s.id !== sessionId);

    if (stateSesi[persona].sessions.length === 0) {
        buatSesiBaru(persona, false);
    } else if (stateSesi[persona].activeId === sessionId) {
        stateSesi[persona].activeId = stateSesi[persona].sessions[0].id;
    }

    simpanSesiKeStorage(persona);
    renderSidebarSesi(persona);
    renderIsiPesanSesi(persona);
}

function resetSesiAktif(persona) {
    if (stateSesi[persona].isSending) return;
    const sesi = getSesiAktif(persona);
    if (!sesi) return;

    sesi.title = "Percakapan Baru";
    sesi.messages = [buatPesanPembukaDefault(persona)];
    simpanSesiKeStorage(persona);
    renderSidebarSesi(persona);
    renderIsiPesanSesi(persona);
}

function toggleChatSidebar(persona) {
    const sidebar = document.getElementById(`${persona}-sidebar`);
    if (sidebar) sidebar.classList.toggle('sidebar-open');
}

function renderSidebarSesi(persona) {
    const listEl = document.getElementById(`${persona}-sessions-list`);
    const headerTitleEl = document.getElementById(`${persona}-active-session-title`);
    if (!listEl) return;

    listEl.innerHTML = '';
    const activeId = stateSesi[persona].activeId;

    stateSesi[persona].sessions.forEach(sesi => {
        const isActive = sesi.id === activeId;
        if (isActive && headerTitleEl) {
            const subRole = persona === 'albanna' ? 'Murabbi & Pemikir Islam' : 'Cendekiawan Muslimah Ahlul Bait';
            headerTitleEl.textContent = `${sesi.title} • ${subRole}`;
        }

        const item = document.createElement('div');
        item.className = `session-item ${isActive ? 'active' : ''}`;
        item.onclick = () => pilihSesi(persona, sesi.id);

        const jumlahPesan = sesi.messages.filter(m => m.role === 'user').length;
        item.innerHTML = `
            <div class="session-info-text">
                <span class="session-title">${escapeHTML(sesi.title)}</span>
                <span class="session-meta">${escapeHTML(sesi.dateLabel)} • ${jumlahPesan} tanya jawab</span>
            </div>
            <button class="btn-delete-session" title="Hapus riwayat ini" onclick="hapusSesi('${persona}', '${sesi.id}', event)">🗑️</button>
        `;
        listEl.appendChild(item);
    });
}

function renderIsiPesanSesi(persona) {
    const containerId = persona === 'albanna' ? 'chat-messages' : 'zahra-chat-messages';
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    const sesi = getSesiAktif(persona);
    if (!sesi) return;

    sesi.messages.forEach(msg => {
        if (msg.role === 'user') {
            renderBubbleUserDOM(container, persona, msg.text, msg.time);
        } else {
            renderBubbleAIDOM(container, persona, msg.text, msg.arabic || '', msg.isRestricted || false, msg.model || '', msg.time);
        }
    });

    container.scrollTop = container.scrollHeight;
}

function renderBubbleUserDOM(container, persona, teks, waktu) {
    const row = document.createElement('div');
    row.className = persona === 'zahra' ? 'chat-msg-row user-row zahra-user-row' : 'chat-msg-row user-row';
    row.innerHTML = `
        <div class="msg-bubble">
            ${escapeHTML(teks)}
            <span class="msg-time">${escapeHTML(waktu)}</span>
        </div>
    `;
    container.appendChild(row);
}

function renderBubbleAIDOM(container, persona, teks, arabicQuote, isRestricted, modelName, waktu) {
    let formattedText = escapeHTML(teks)
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');

    const labelModel = modelName ? ` • ${modelName}` : '';
    const row = document.createElement('div');

    if (persona === 'albanna') {
        const avatarSrc = document.getElementById('ai-avatar-img')?.src || 'https://upload.wikimedia.org/wikipedia/commons/5/53/Hassan_al-Banna.jpg';
        row.className = 'chat-msg-row ai-row';
        row.innerHTML = `
            <img src="${avatarSrc}" alt="Hassan Al-Banna" class="msg-avatar-small">
            <div class="msg-bubble ${isRestricted ? 'syariah-warning' : ''}">
                ${arabicQuote ? `<span class="msg-arabic-quote">${arabicQuote}</span>` : ''}
                <div>${formattedText}</div>
                <span class="msg-time">${escapeHTML(waktu)} • Asisten Al-Banna${labelModel}</span>
            </div>
        `;
    } else {
        row.className = 'chat-msg-row ai-row zahra-row';
        row.innerHTML = `
            <div class="msg-avatar-small" style="display:flex;align-items:center;justify-content:center;background:#042f2e;color:#2dd4bf;font-weight:bold;">۞</div>
            <div class="msg-bubble ${isRestricted ? 'syariah-warning' : ''}">
                ${arabicQuote ? `<span class="msg-arabic-quote">${arabicQuote}</span>` : ''}
                <div>${formattedText}</div>
                <span class="msg-time">${escapeHTML(waktu)} • Zahra-e-Ghadir Khum${labelModel}</span>
            </div>
        `;
    }
    container.appendChild(row);
}

function tampilkanTypingPersona(persona) {
    const containerId = persona === 'albanna' ? 'chat-messages' : 'zahra-chat-messages';
    const container = document.getElementById(containerId);
    if (!container) return null;

    const id = `typing-${persona}-${Date.now()}`;
    const row = document.createElement('div');

    if (persona === 'albanna') {
        const avatarSrc = document.getElementById('ai-avatar-img')?.src || 'https://upload.wikimedia.org/wikipedia/commons/5/53/Hassan_al-Banna.jpg';
        row.className = 'chat-msg-row ai-row';
        row.innerHTML = `
            <img src="${avatarSrc}" alt="Hassan Al-Banna" class="msg-avatar-small">
            <div class="msg-bubble">
                <div class="typing-indicator"><span></span><span></span><span></span></div>
            </div>
        `;
    } else {
        row.className = 'chat-msg-row ai-row zahra-row';
        row.innerHTML = `
            <div class="msg-avatar-small" style="display:flex;align-items:center;justify-content:center;background:#042f2e;color:#2dd4bf;font-weight:bold;">۞</div>
            <div class="msg-bubble">
                <div class="typing-indicator"><span></span><span></span><span></span></div>
            </div>
        `;
    }

    row.id = id;
    container.appendChild(row);
    container.scrollTop = container.scrollHeight;
    return id;
}

function hapusTyping(id) {
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.remove();
}

async function prosesKirimPesanKeGroq(persona, teksUser) {
    if (stateSesi[persona].isSending) return;
    const sesi = getSesiAktif(persona);
    if (!sesi) return;

    stateSesi[persona].isSending = true;

    const inputId = persona === 'albanna' ? 'chat-input' : 'zahra-chat-input';
    const btnId = persona === 'albanna' ? 'btn-send' : 'zahra-btn-send';
    const containerId = persona === 'albanna' ? 'chat-messages' : 'zahra-chat-messages';

    const inputEl = document.getElementById(inputId);
    const btnEl = document.getElementById(btnId);
    const containerEl = document.getElementById(containerId);

    if (inputEl) {
        inputEl.value = '';
        inputEl.disabled = true;
    }
    if (btnEl) btnEl.disabled = true;

    const waktuUser = getWaktuSekarang();
    sesi.messages.push({
        role: 'user',
        text: teksUser,
        time: waktuUser
    });

    const jumlahPesanUser = sesi.messages.filter(m => m.role === 'user').length;
    if (jumlahPesanUser === 1) {
        sesi.title = teksUser.length > 34 ? teksUser.slice(0, 34) + '...' : teksUser;
    }

    simpanSesiKeStorage(persona);
    renderSidebarSesi(persona);
    renderBubbleUserDOM(containerEl, persona, teksUser, waktuUser);
    containerEl.scrollTop = containerEl.scrollHeight;

    if (cekPelanggaranSyariat(teksUser)) {
        const pesanTolak = persona === 'albanna'
            ? "⚠️ **Maaf, wahai saudaraku.** Permintaan atau pembahasan ini mengarah pada hal yang bertentangan dengan **Syariat Islam**, adab, dan kemaslahatan diri. Mari kita alihkan diskusi kepada hal-hal yang mendatangkan ilmu bermanfaat dan ridha Allah Subhanahu wa Ta'ala."
            : "⚠️ **Maaf, wahai saudaraku.** Topik ini tidak sejalan dengan nilai kesucian akhlak, adab Ahlul Bait, dan **Syariat Islam**. Mari kita jaga kemurnian hati dan lisan dengan membahas ilmu yang bermanfaat.";
        const arabTolak = persona === 'albanna'
            ? "وَلَا تَقْرَبُوا الْفَوَاحِشَ مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ"
            : "إِنَّمَا يُرِيدُ اللَّهُ لِيُذْهِبَ عَنكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ";

        const waktuTolak = getWaktuSekarang();
        sesi.messages.push({
            role: 'assistant',
            text: pesanTolak,
            arabic: arabTolak,
            time: waktuTolak,
            model: "",
            isRestricted: true
        });
        simpanSesiKeStorage(persona);
        renderBubbleAIDOM(containerEl, persona, pesanTolak, arabTolak, true, "", waktuTolak);
        containerEl.scrollTop = containerEl.scrollHeight;

        stateSesi[persona].isSending = false;
        if (inputEl) { inputEl.disabled = false; inputEl.focus(); }
        if (btnEl) btnEl.disabled = false;
        return;
    }

    const systemPrompt = persona === 'albanna' ? SYSTEM_PROMPT_AL_BANNA : SYSTEM_PROMPT_ZAHRA;
    const konteksGroq = [
        { role: "system", content: systemPrompt },
        ...sesi.messages
            .filter(m => !m.isRestricted)
            .slice(-12)
            .map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }))
    ];

    const typingId = tampilkanTypingPersona(persona);

    try {
        if (!GROQ_API_KEY || GROQ_API_KEY.includes("TEMPEL_API_KEY")) {
            throw new Error("API Key Groq belum dimasukkan di script.js.");
        }

        let balasanAI = null;
        let modelDipakai = "";
        let errorTerakhir = "";

        for (const modelAktif of DAFTAR_MODEL_GROQ) {
            const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${GROQ_API_KEY}`
                },
                body: JSON.stringify({
                    model: modelAktif,
                    messages: konteksGroq,
                    temperature: 0.7,
                    max_tokens: 1024
                })
            });

            const data = await response.json();

            if (response.ok && data.choices?.[0]?.message?.content) {
                balasanAI = data.choices[0].message.content;
                modelDipakai = modelAktif;
                break;
            } else {
                errorTerakhir = data.error?.message || `Model ${modelAktif} gagal merespons.`;
                if (response.status === 401) {
                    throw new Error("API Key Groq tidak valid atau sudah dicabut (Invalid API Key).");
                }
            }
        }

        if (!balasanAI) {
            throw new Error(errorTerakhir);
        }

        hapusTyping(typingId);
        const waktuAI = getWaktuSekarang();

        sesi.messages.push({
            role: 'assistant',
            text: balasanAI,
            arabic: "",
            time: waktuAI,
            model: modelDipakai,
            isRestricted: false
        });

        simpanSesiKeStorage(persona);
        renderSidebarSesi(persona);
        renderBubbleAIDOM(containerEl, persona, balasanAI, "", false, modelDipakai, waktuAI);
        containerEl.scrollTop = containerEl.scrollHeight;

    } catch (error) {
        hapusTyping(typingId);
        const waktuErr = getWaktuSekarang();
        const teksErr = `⚠️ **Terjadi kendala koneksi AI:** ${error.message}\n\nSilakan periksa kembali **GROQ_API_KEY** di \`script.js\`.`;
        sesi.messages.push({
            role: 'assistant',
            text: teksErr,
            arabic: "",
            time: waktuErr,
            model: "",
            isRestricted: true
        });
        simpanSesiKeStorage(persona);
        renderBubbleAIDOM(containerEl, persona, teksErr, "", true, "", waktuErr);
        containerEl.scrollTop = containerEl.scrollHeight;
    } finally {
        stateSesi[persona].isSending = false;
        if (inputEl) {
            inputEl.disabled = false;
            inputEl.focus();
        }
        if (btnEl) btnEl.disabled = false;
    }
}

function bukaChatbot() {
    sembunyikanSemuaHalaman();
    document.getElementById('chatbot-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);

    muatSemuaSesiDariStorage('albanna');
    renderSidebarSesi('albanna');
    renderIsiPesanSesi('albanna');

    setTimeout(() => {
        const input = document.getElementById('chat-input');
        if (input) input.focus();
    }, 100);
}

function tutupChatbot() {
    bukaTabUtama('projects');
}

function kirimPertanyaanSaran(teks) {
    prosesKirimPesanKeGroq('albanna', teks);
}

function handleChatSubmit(event) {
    event.preventDefault();
    const input = document.getElementById('chat-input');
    const teks = input ? input.value.trim() : '';
    if (!teks) return;
    prosesKirimPesanKeGroq('albanna', teks);
}


// =================================================================
// 8. EASTER EGG I (ZAHRA-E-GHADIR KHUM) & EASTER EGG II (KAPSUL WAKTU)
// =================================================================
let easterClickCount = 0;
let easterClickTimer = null;

function triggerEasterEgg() {
    easterClickCount++;
    clearTimeout(easterClickTimer);

    if (easterClickCount >= 3 && easterClickCount < 5) {
        tampilkanToastEaster(`✨ ${5 - easterClickCount} klik lagi untuk membuka ruang rahasia I...`);
    }

    if (easterClickCount >= 5) {
        easterClickCount = 0;
        localStorage.setItem('luqman_ee1_unlocked', 'true');
        tampilkanToastEaster("۞ Easter Egg I Terbuka: Zahra-e-Ghadir Khum!");
        setTimeout(() => {
            bukaZahraChatbot();
        }, 450);
        return;
    }

    easterClickTimer = setTimeout(() => {
        easterClickCount = 0;
    }, 2500);
}

function tampilkanToastEaster(pesan) {
    document.querySelectorAll('.easter-toast').forEach(el => el.remove());
    const toast = document.createElement('div');
    toast.className = 'easter-toast';
    toast.textContent = pesan;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
}

function bukaZahraChatbot() {
    sembunyikanSemuaHalaman();
    document.getElementById('zahra-chatbot-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);

    muatSemuaSesiDariStorage('zahra');
    renderSidebarSesi('zahra');
    renderIsiPesanSesi('zahra');

    setTimeout(() => {
        const input = document.getElementById('zahra-chat-input');
        if (input) input.focus();
    }, 100);
}

function tutupZahraChatbot() {
    bukaTabUtama('home');
}

function kirimSaranZahra(teks) {
    prosesKirimPesanKeGroq('zahra', teks);
}

function handleZahraSubmit(event) {
    event.preventDefault();
    const input = document.getElementById('zahra-chat-input');
    const teks = input ? input.value.trim() : '';
    if (!teks) return;
    prosesKirimPesanKeGroq('zahra', teks);
}

// --- EASTER EGG II: KAPSUL WAKTU PERADABAN ISLAM & GULUNGAN HIKMAH ---
let easterDuaClickCount = 0;
let easterDuaTimer = null;
let secretCodeBuffer = "";

function triggerEasterEggDua() {
    easterDuaClickCount++;
    clearTimeout(easterDuaTimer);

    if (easterDuaClickCount >= 3 && easterDuaClickCount < 5) {
        tampilkanToastEaster(`⏳ ${5 - easterDuaClickCount} klik lagi untuk membuka Kapsul Waktu...`);
    }

    if (easterDuaClickCount >= 5) {
        easterDuaClickCount = 0;
        bukaTimeCapsule();
        return;
    }

    easterDuaTimer = setTimeout(() => {
        easterDuaClickCount = 0;
    }, 2500);
}

document.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName?.toLowerCase();
    if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

    if (/^[0-9]$/.test(e.key)) {
        secretCodeBuffer += e.key;
        if (secretCodeBuffer.length > 4) {
            secretCodeBuffer = secretCodeBuffer.slice(-4);
        }
        if (secretCodeBuffer === "1928") {
            secretCodeBuffer = "";
            bukaTimeCapsule();
        }
    }
});

const DATA_ERA_PERADABAN = [
    {
        year: "610 M – 632 M",
        title: "Cahaya Wahyu di Gua Hira & Masyarakat Madani",
        desc: "Rasulullah ﷺ membangun fondasi akidah tauhid di Makkah selama 13 tahun, lalu mendirikan masyarakat madani berlandaskan Piagam Madinah yang menyatukan Muhajirin dan Anshar.",
        center: "📍 Pusat: Makkah & Madinah",
        figure: "🌟 Tokoh: Rasulullah ﷺ",
        icon: "🕋",
        quote: "\"Aku tinggalkan untuk kalian dua perkara; kalian tidak akan tersesat selama berpegang teguh pada keduanya: Kitabullah dan Sunnah Nabi-Nya.\""
    },
    {
        year: "632 M – 661 M",
        title: "Era Khulafaur Rasyidin & Keadilan Semesta",
        desc: "Kepemimpinan Abu Bakar, Umar bin Khattab, Utsman bin Affan, dan Ali bin Abi Thalib radhiyallahu 'anhum yang membukukan mushaf Al-Qur'an dan menyebarkan keadilan dari Syam hingga Persia.",
        center: "📍 Pusat: Madinah & Kufah",
        figure: "🌟 Tokoh: Khulafaur Rasyidin",
        icon: "⚖️",
        quote: "\"Sejak kapan kalian memperbudak manusia, padahal ibu-ibu mereka melahirkan mereka dalam keadaan merdeka?\" — Umar bin Khattab"
    },
    {
        year: "786 M – 1258 M",
        title: "Zaman Keemasan Sains & Baitul Hikmah Baghdad",
        desc: "Peradaban Islam menjadi mercusuar ilmu pengetahuan dunia. Lahirnya Al-Khawarizmi (Aljabar), Ibnu Sina (Kedokteran), Ibnu Al-Haytham (Optik), serta 4 Imam Madzhab Fikih.",
        center: "📍 Pusat: Baghdad, Kordoba & Kairo",
        figure: "🌟 Tokoh: Al-Khawarizmi & Imam 4 Madzhab",
        icon: "🔭",
        quote: "\"Tinta para ulama lebih mulia daripada darah para syuhada di jalan kebenaran.\""
    },
    {
        year: "1187 M",
        title: "Pembebasan Baitul Maqdis (Al-Quds)",
        desc: "Setelah menyatukan barisan umat melalui perbaikan akidah dan pendidikan (Madrasah Nizamiyah), Shalahuddin Al-Ayyubi membebaskan Masjidil Aqsa dengan penuh kasih sayang tanpa balas dendam.",
        center: "📍 Pusat: Damaskus, Kairo & Al-Quds",
        figure: "🌟 Tokoh: Shalahuddin Al-Ayyubi",
        icon: "🕌",
        quote: "\"Kemenangan sejati dimulai dari bersatunya hati umat di atas ketakwaan sebelum turun ke medan perjuangan.\""
    },
    {
        year: "1453 M",
        title: "Penaklukan Konstantinopel (Bisyarah Nabawiyah)",
        desc: "Sultan Muhammad Al-Fatih pada usia 21 tahun mewujudkan kabar gembira Rasulullah ﷺ dengan memadukan strategi rekayasa teknologi meriam, armada laut, dan ketakwaan pasukan.",
        center: "📍 Pusat: Istanbul (Islambul)",
        figure: "🌟 Tokoh: Sultan Muhammad Al-Fatih",
        icon: "🏰",
        quote: "\"Sebaik-baik pemimpin adalah pemimpinnya, dan sebaik-baik pasukan adalah pasukannya.\" — HR. Ahmad"
    },
    {
        year: "1928 M – Kini",
        title: "Kebangkitan Tajdid & Dakwah Era Digital",
        desc: "Pasca runtuhnya Kekhalifahan Utsmaniyah (1924), Imam Hassan Al-Banna menyalakan kembali obor tarbiyah dan kebangkitan umat dari Ismailiyah hingga menginspirasi generasi muslim modern.",
        center: "📍 Pusat: Dunia Islam Global",
        figure: "🌟 Tokoh: Imam Hassan Al-Banna",
        icon: "☪️",
        quote: "\"Perbaikilah dirimu sendiri, dan serulah orang lain kepada kebaikan, niscaya kebangkitan itu akan tegak.\""
    }
];

const DAFTAR_HIKMAH_EMAS = [
    {
        arabic: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
        text: "\"Barangsiapa menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju surga.\"",
        source: "— HR. Muslim"
    },
    {
        arabic: "الْوَقْتُ هُوَ الْحَيَاةُ",
        text: "\"Waktu adalah kehidupan itu sendiri; maka janganlah engkau sia-siakan sedetik pun kecuali untuk kebaikan yang abadi.\"",
        source: "— Imam Syahid Hassan Al-Banna"
    },
    {
        arabic: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ",
        text: "\"Sesungguhnya Allah tidak akan mengubah keadaan suatu kaum sebelum mereka mengubah keadaan yang ada pada diri mereka sendiri.\"",
        source: "— QS. Ar-Ra'd: 11"
    },
    {
        arabic: "إِذَا صَحَّتِ الْعَقِيدَةُ صَحَّتِ الْحَيَاةُ كُلُّهَا",
        text: "\"Apabila lurus akidah seseorang, maka akan lurus pula seluruh jalan kehidupannya.\"",
        source: "— Kaidah Tarbiyah Islamiyah"
    },
    {
        arabic: "مَنْ أَرَادَ الدُّنْيَا فَعَلَيْهِ بِالْعِلْمِ، وَمَنْ أَرَادَ الْآخِرَةَ فَعَلَيْهِ بِالْعِلْمِ",
        text: "\"Barangsiapa menginginkan dunia hendaklah ia berilmu, dan barangsiapa menginginkan akhirat hendaklah ia berilmu.\"",
        source: "— Imam Asy-Syafi'i rahimahullah"
    },
    {
        arabic: "أَصْلِحْ نَفْسَكَ وَادْعُ غَيْرَكَ",
        text: "\"Perbaikilah dirimu sendiri dan ajaklah orang lain kepada kebaikan.\"",
        source: "— Wasiat Dakwah Ikhwanul Muslimin"
    }
];

function bukaTimeCapsule() {
    localStorage.setItem('luqman_ee2_unlocked', 'true');
    tampilkanToastEaster("⏳ Easter Egg II Terbuka: Kapsul Waktu Peradaban Islam!");

    sembunyikanSemuaHalaman();
    document.getElementById('time-capsule-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);

    const ee1 = localStorage.getItem('luqman_ee1_unlocked') === 'true';
    const badgeEl = document.getElementById('vault-badge-status');
    if (badgeEl) {
        badgeEl.textContent = ee1
            ? "👑 Master Penjelajah (2/2 Easter Egg Terbuka!)"
            : "🏅 Penjelajah Waktu (1/2 Easter Egg)";
    }

    const firstBtn = document.querySelector('#era-selector-bar .era-btn');
    if (firstBtn) pilihEraPeradaban(0, firstBtn);
}

function tutupTimeCapsule() {
    bukaTabUtama('home');
}

function pilihEraPeradaban(index, btnEl) {
    const era = DATA_ERA_PERADABAN[index];
    if (!era) return;

    document.querySelectorAll('#era-selector-bar .era-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    document.getElementById('era-year-text').textContent = era.year;
    document.getElementById('era-title-text').textContent = era.title;
    document.getElementById('era-desc-text').textContent = era.desc;
    document.getElementById('era-center-tag').textContent = era.center;
    document.getElementById('era-figure-tag').textContent = era.figure;
    document.getElementById('era-icon-text').textContent = era.icon;
    document.getElementById('era-quote-text').textContent = era.quote;
}

let lastHikmahIdx = 0;
function putarHikmahAcak() {
    const box = document.getElementById('scroll-parchment-box');
    if (!box) return;

    let idx;
    do {
        idx = Math.floor(Math.random() * DAFTAR_HIKMAH_EMAS.length);
    } while (idx === lastHikmahIdx && DAFTAR_HIKMAH_EMAS.length > 1);
    lastHikmahIdx = idx;

    const item = DAFTAR_HIKMAH_EMAS[idx];
    box.style.opacity = '0.2';
    setTimeout(() => {
        document.getElementById('hikmah-arabic').textContent = item.arabic;
        document.getElementById('hikmah-text').textContent = item.text;
        document.getElementById('hikmah-source').textContent = item.source;
        box.style.opacity = '1';
    }, 200);
}


// =================================================================
// 9. AUTO-TRANSLATE BAHASA TIMUR TENGAH (ARAB, PERSIA, TURKI)
// =================================================================
const KAMUS_TERJEMAHAN_WEB = {
    id: {
        dir: "ltr",
        nav_home: "Beranda",
        nav_about: "Tentang Saya",
        nav_projects: "Projek & Karya",
        nav_contact: "Kontak",
        hero_badge: "☪ Ahlan Wa Sahlan di Ruang Karya Digital",
        salam: "Assalamualaikum Warahmatullahi Wabarakatuh",
        tagline: "Berikhtiar menciptakan karya digital yang bermanfaat, kokoh dalam akidah, dan membawa keberkahan bagi peradaban umat.",
        btn_proj: "Jelajahi Projek →",
        btn_prof: "Profil & Prinsip",
        about_title: "Tentang Saya",
        about_body: "Saya adalah Luqman Azkiya Athaillah, biasa dipanggil Luqman atau dengan nama panggung Luqman Pasha. Saya adalah seorang pelajar di SMPIT As-Syifa Boarding School JalanCagak 1 yang bertekad memadukan kemajuan teknologi IT dengan prinsip-prinsip Islam yang murni.",
        proj_title: "Projek & Karya Pilihan",
        contact_title: "Hubungi Saya",
        card_lang_title: "Al-Lisan: Belajar Bahasa Asing",
        card_lang_desc: "Belajar kosakata dan kuis interaktif ala Duolingo untuk bahasa Turki, Persia, Ibrani, dan Cina.",
        card_lang_btn: "Mulai Belajar →"
    },
    ar: {
        dir: "rtl",
        nav_home: "الرئيسية",
        nav_about: "من أنا",
        nav_projects: "المشاريع والأعمال",
        nav_contact: "تواصل معي",
        hero_badge: "☪ أهلاً وسهلاً بكم في فضاء الإبداع الرقمي",
        salam: "السلام عليكم ورحمة الله وبركاته",
        tagline: "نسعى لابتكار أعمال رقمية نافعة، راسخة في العقيدة، وتعود بالخير والبركة على حضارة الأمة الإسلامية.",
        btn_proj: "استكشف المشاريع ←",
        btn_prof: "السيرة والمبادئ",
        about_title: "من أنا",
        about_body: "أنا لقمان أزكيا عطاء الله (لقمان باشا)، طالب في مدرسة الشفاء الإسلامية الداخلية (SMPIT As-Syifa)، أسعى للجمع بين التطور التكنولوجي الحديث والمبادئ الإسلامية الأصيلة.",
        proj_title: "المشاريع والأعمال المختارة",
        contact_title: "تواصل معي",
        card_lang_title: "أكاديمية اللسان: تعلم اللغات",
        card_lang_desc: "تعلم المفردات والاختبارات التفاعلية بأسلوب دولينجو للغات التركية والفارسية والعبرية والصينية.",
        card_lang_btn: "ابدأ التعلم ←"
    },
    fa: {
        dir: "rtl",
        nav_home: "صفحه اصلی",
        nav_about: "درباره من",
        nav_projects: "پروژه‌ها و آثار",
        nav_contact: "تماس با من",
        hero_badge: "☪ به فضای آثار دیجیتال خوش آمدید",
        salam: "سلام علیکم و رحمة الله و برکاته",
        tagline: "تلاش برای خلق آثار دیجیتال سودمند، استوار بر عقیده و مایه برکت برای تمدن امت اسلامی.",
        btn_proj: "مشاهده پروژه‌ها ←",
        btn_prof: "معرفی و اصول",
        about_title: "درباره من",
        about_body: "من لقمان ازکیا عطاءالله (لقمان پاشا) هستم؛ دانش‌آموز مدرسه شبانه‌روزی اسلامی الشفا که برای پیوند دادن فناوری اطلاعات با اصول اصیل اسلامی تلاش می‌کنم.",
        proj_title: "پروژه‌ها و آثار برگزیده",
        contact_title: "تماس با من",
        card_lang_title: "آکادمی اللسان: آموزش زبان",
        card_lang_desc: "یادگیری واژگان و آزمون‌های تعاملی به سبک دولینگو برای زبان‌های ترکی، فارسی، عبری و چینی.",
        card_lang_btn: "شروع یادگیری ←"
    },
    tr: {
        dir: "ltr",
        nav_home: "Ana Sayfa",
        nav_about: "Hakkımda",
        nav_projects: "Projeler ve Eserler",
        nav_contact: "İletişim",
        hero_badge: "☪ Dijital Eserler Alanına Hoş Geldiniz",
        salam: "Esselamu Aleykum ve Rahmetullahi ve Berekatuh",
        tagline: "İslam medeniyetine bereket getiren, akidede sağlam ve faydalı dijital eserler üretmeye gayret ediyoruz.",
        btn_proj: "Projeleri Keşfet →",
        btn_prof: "Profil ve İlkeler",
        about_title: "Hakkımda",
        about_body: "Ben Luqman Azkiya Athaillah (Luqman Paşa). As-Syifa Yatılı İslam Okulu öğrencisiyim ve modern bilişim teknolojisini saf İslami ilkelerle birleştirmeyi hedefliyorum.",
        proj_title: "Seçkin Projeler ve Eserler",
        contact_title: "İletişime Geçin",
        card_lang_title: "El-Lisan: Yabancı Dil Öğren",
        card_lang_desc: "Türkçe, Farsça, İbranice ve Çince dilleri için Duolingo tarzında etkileşimli kelime ve testler.",
        card_lang_btn: "Öğrenmeye Başla →"
    }
};

function ubahBahasaWebsite(kodeBahasa) {
    const data = KAMUS_TERJEMAHAN_WEB[kodeBahasa] || KAMUS_TERJEMAHAN_WEB.id;
    document.documentElement.setAttribute('lang', kodeBahasa);
    document.documentElement.setAttribute('dir', data.dir);
    localStorage.setItem('luqman_site_lang', kodeBahasa);

    const mapSelectorText = [
        ['#nav-home', data.nav_home],
        ['#nav-about', data.nav_about],
        ['#nav-projects', data.nav_projects],
        ['#nav-contact', data.nav_contact],
        ['.hero-badge', data.hero_badge],
        ['.salam', data.salam],
        ['.tagline', data.tagline],
        ['.hero-btn-group .btn-primary', data.btn_proj],
        ['.hero-btn-group .btn-secondary', data.btn_prof],
        ['#about .section-header h2', data.about_title],
        ['.about-content p', data.about_body],
        ['#projects .section-header h2', data.proj_title],
        ['#contact-section .section-header h2', data.contact_title],
        ['[data-i18n="card_lang_title"]', data.card_lang_title],
        ['[data-i18n="card_lang_desc"]', data.card_lang_desc],
        ['[data-i18n="card_lang_btn"]', data.card_lang_btn]
    ];

    mapSelectorText.forEach(([selector, teks]) => {
        const el = document.querySelector(selector);
        if (el && teks) el.textContent = teks;
    });
}


// =================================================================
// 10. APLIKASI BELAJAR BAHASA CEFR (A1–C2), KAMUS & PELAFALAN AUDIO
// =================================================================
const URUTAN_LEVEL_CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const KODE_SUARA_TTS = {
    tr: 'tr-TR',
    fa: 'fa-IR',
    he: 'he-IL',
    zh: 'zh-CN'
};

const BANK_SOAL_BAHASA = {
    tr: {
        A1: [
            { script: "Merhaba", translit: "/mer-ha-ba/", hint: "Sapaan umum sehari-hari di Turki", correct: "Halo / Selamat datang", options: ["Halo / Selamat datang", "Terima kasih", "Selamat malam", "Apa kabar?"] },
            { script: "Teşekkür ederim", translit: "/te-syek-kür e-de-rim/", hint: "Ungkapan rasa syukur/terima kasih", correct: "Terima kasih", options: ["Maafkan saya", "Terima kasih", "Sampai jumpa", "Silakan masuk"] },
            { script: "Kitap", translit: "/ki-tap/", hint: "Serapan dari bahasa Arab 'Kitab'", correct: "Buku", options: ["Pena", "Sekolah", "Buku", "Meja"] },
            { script: "Su", translit: "/su/", hint: "Kebutuhan pokok untuk minum", correct: "Air", options: ["Roti", "Api", "Air", "Susu"] },
            { script: "Evet / Hayır", translit: "/e-vet / ha-yır/", hint: "Kata persetujuan dan penolakan dasar", correct: "Ya / Tidak", options: ["Ya / Tidak", "Besar / Kecil", "Pagi / Malam", "Kiri / Kanan"] }
        ],
        A2: [
            { script: "Nasılsınız?", translit: "/na-sıl-sı-nız/", hint: "Menanyakan kabar secara sopan/jamak", correct: "Apa kabar Anda?", options: ["Siapa nama Anda?", "Apa kabar Anda?", "Di mana rumah Anda?", "Berapa harganya?"] },
            { script: "Bugün hava çok güzel", translit: "/bu-gün ha-va çok gü-zel/", hint: "Percakapan ringan tentang cuaca", correct: "Hari ini cuacanya sangat bagus", options: ["Hari ini hujan deras", "Hari ini cuacanya sangat bagus", "Besok saya pergi ke pasar", "Makanan ini sangat pedas"] },
            { script: "İstasyon nerede?", translit: "/is-tas-yon ne-re-de/", hint: "Bertanya arah saat bepergian", correct: "Di mana stasiun?", options: ["Kapan kereta berangkat?", "Di mana stasiun?", "Berapa harga tiketnya?", "Apakah ini jalan yang benar?"] },
            { script: "Yemek lezzetli", translit: "/ye-mek lez-zet-li/", hint: "Pujian saat makan bersama", correct: "Makanannya lezat", options: ["Minumannya dingin", "Makanannya lezat", "Restorannya penuh", "Saya sudah kenyang"] },
            { script: "Yardım edebilir misiniz?", translit: "/yar-dım e-de-bi-lir mi-si-niz/", hint: "Meminta bantuan dengan sopan", correct: "Bisakah Anda membantu saya?", options: ["Bisakah Anda membantu saya?", "Apakah Anda mengerti?", "Bolehkah saya duduk di sini?", "Jam berapa sekarang?"] }
        ],
        B1: [
            { script: "Eğitim toplumun temelidir", translit: "/e-ği-tim top-lu-mun te-me-li-dir/", hint: "Kosakata sosial & pendidikan", correct: "Pendidikan adalah fondasi masyarakat", options: ["Ekonomi menentukan masa depan", "Pendidikan adalah fondasi masyarakat", "Kesehatan lebih berharga dari harta", "Teknologi berkembang sangat cepat"] },
            { script: "Tecrübe en iyi öğretmendir", translit: "/tec-rü-be en i-yi öğ-ret-men-dir/", hint: "Ungkapan tentang pembelajaran hidup", correct: "Pengalaman adalah guru terbaik", options: ["Kesabaran membawa kemenangan", "Pengalaman adalah guru terbaik", "Ilmu tanpa amal bagai pohon tak berbuah", "Waktu berjalan tanpa henti"] },
            { script: "Karar vermeden önce düşünmeliyiz", translit: "/ka-rar ver-me-den ön-ce dü-şün-me-li-yiz/", hint: "Kalimat saran & kehati-hatian", correct: "Kita harus berpikir sebelum mengambil keputusan", options: ["Kita harus segera berangkat pagi ini", "Kita harus berpikir sebelum mengambil keputusan", "Mereka sudah menyepakati perjanjian itu", "Jangan ragu untuk menyampaikan pendapat"] },
            { script: "Kültürel miras", translit: "/kül-tü-rel mi-ras/", hint: "Istilah sejarah dan peradaban", correct: "Warisan budaya", options: ["Perdagangan internasional", "Warisan budaya", "Pembangunan kota", "Kebijakan luar negeri"] },
            { script: "Sorumluluk almak", translit: "/so-rum-lu-luk al-mak/", hint: "Frasa kerja tentang karakter", correct: "Mengambil tanggung jawab", options: ["Menghindari masalah", "Mengambil tanggung jawab", "Memberikan penjelasan", "Mencari kesempatan"] }
        ],
        B2: [
            { script: "Sürdürülebilir kalkınma", translit: "/sür-dü-rü-le-bi-lir kal-kın-ma/", hint: "Istilah ekonomi & lingkungan modern", correct: "Pembangunan berkelanjutan", options: ["Pertumbuhan penduduk", "Pembangunan berkelanjutan", "Krisis keuangan global", "Reformasi birokrasi"] },
            { script: "Eleştirel düşünme becerisi", translit: "/e-leş-ti-rel dü-şün-me be-ce-ri-si/", hint: "Kompetensi akademik tingkat lanjut", correct: "Keterampilan berpikir kritis", options: ["Kemampuan berbicara di depan umum", "Keterampilan berpikir kritis", "Metode penelitian lapangan", "Kecerdasan emosional"] },
            { script: "Bu konuyu derinlemesine inceledik", translit: "/bu ko-nu-yu de-rin-le-me-si-ne in-ce-le-dik/", hint: "Konteks diskusi analisis", correct: "Kami telah mengkaji topik ini secara mendalam", options: ["Kami menunda pembahasan topik ini", "Kami telah mengkaji topik ini secara mendalam", "Topik ini belum pernah dibahas sebelumnya", "Semua peserta menyetujui usulan tersebut"] },
            { script: "Önyargılardan kurtulmak", translit: "/ön-yar-gı-lar-dan kur-tul-mak/", hint: "Psikologi sosial & etika", correct: "Membebaskan diri dari prasangka", options: ["Mempertahankan tradisi lama", "Membebaskan diri dari prasangka", "Menghadapi tantangan zaman", "Meningkatkan kerja sama tim"] },
            { script: "Uzlaşmaya varmak", translit: "/uz-laş-ma-ya var-mak/", hint: "Bahasa diplomasi & negosiasi", correct: "Mencapai kesepakatan / kompromi", options: ["Memutuskan hubungan diplomatik", "Mencapai kesepakatan / kompromi", "Mengajukan keberatan resmi", "Membatalkan perjanjian sepihak"] }
        ],
        C1: [
            { script: "Medeniyetler arası diyalog", translit: "/me-de-ni-yet-ler a-ra-sı di-ya-log/", hint: "Wacana pemikiran & hubungan antarbangsa", correct: "Dialog antarperadaban", options: ["Sejarah diplomasi modern", "Dialog antarperadaban", "Kedaulatan hukum nasional", "Transformasi struktur sosial"] },
            { script: "Hakikati idrak etmek", translit: "/ha-ki-ka-ti id-rak et-mek/", hint: "Diksi sastra & filsafat Turki tinggi", correct: "Memahami/menyadari kebenaran hakiki", options: ["Menyembunyikan fakta sejarah", "Memahami/menyadari kebenaran hakiki", "Memperdebatkan istilah teknis", "Merumuskan teori baru"] },
            { script: "Mütefekkir", translit: "/mü-te-fek-kir/", hint: "Serapan Arab-Turki untuk cendekiawan", correct: "Pemikir / Intelektual mendalam", options: ["Pemikir / Intelektual mendalam", "Penerjemah naskah kuno", "Pengamat ekonomi pasar", "Penasihat hukum negara"] },
            { script: "İstişare mekanizması", translit: "/is-ti-şa-re me-ka-niz-ma-sı/", hint: "Tata kelola musyawarah kelembagaan", correct: "Mekanisme musyawarah / konsultasi", options: ["Sistem pengawasan anggaran", "Mekanisme musyawarah / konsultasi", "Prosedur pemilihan umum", "Kebijakan pertahanan wilayah"] },
            { script: "Basiret sahibi olmak", translit: "/ba-si-ret sa-hi-bi ol-mak/", hint: "Ungkapan hikmah & kepemimpinan", correct: "Memiliki pandangan batin yang tajam / bijaksana", options: ["Memiliki kekayaan yang melimpah", "Memiliki pandangan batin yang tajam / bijaksana", "Menguasai berbagai bahasa asing", "Memegang jabatan tinggi"] }
        ],
        C2: [
            { script: "Damlaya damlaya göl olur", translit: "/dam-la-ya dam-la-ya göl o-lur/", hint: "Peribahasa klasik Turki (Atasözü)", correct: "Sedikit demi sedikit lama-lama menjadi bukit (danau)", options: ["Air tenang menghanyutkan", "Sedikit demi sedikit lama-lama menjadi bukit (danau)", "Sekali merengkuh dayung dua tiga pulau terlampaui", "Bagai air di atas daun talas"] },
            { script: "Gönül ferman dinlemez", translit: "/gö-nül fer-man din-le-mez/", hint: "Idiom sastra Utsmani-Turki", correct: "Hati nurani tidak tunduk pada titah paksaan", options: ["Keputusan raja tidak dapat diganggu gugat", "Hati nurani tidak tunduk pada titah paksaan", "Akal sehat selalu mengalahkan emosi", "Kesetiaan diuji saat masa sulit"] },
            { script: "İlm-i siyaset", translit: "/il-mi si-ya-set/", hint: "Istilah klasik kenegaraan Utsmani", correct: "Seni dan ilmu tata kelola pemerintahan", options: ["Hukum perdata internasional", "Seni dan ilmu tata kelola pemerintahan", "Filsafat estetika dan sastra", "Sejarah perdagangan jalur sutra"] },
            { script: "Feraset ve basiret", translit: "/fe-ra-set ve ba-si-ret/", hint: "Padanan kata sastra tingkat tertinggi", correct: "Ketajaman firasat dan kedalaman pandangan", options: ["Keberanian dan kekuatan fisik", "Ketajaman firasat dan kedalaman pandangan", "Keadilan dan kemakmuran rakyat", "Kefasihan lidah dan keindahan syair"] },
            { script: "Ayinesi iştir kişinin lafa bakılmaz", translit: "/a-yi-ne-si iş-tir ki-şi-nin la-fa ba-kıl-maz/", hint: "Bait syair klasik Ziya Paşa", correct: "Cermin seseorang adalah perbuatannya, bukan sekadar ucapannya", options: ["Cermin seseorang adalah perbuatannya, bukan sekadar ucapannya", "Lidah lebih tajam daripada pedang", "Ilmu yang tidak diamalkan akan hilang", "Setiap zaman memiliki pemimpinnya sendiri"] }
        ]
    },
    fa: {
        A1: [
            { script: "سلام (Salām)", translit: "/sa-laam/", hint: "Sapaan pembuka dalam bahasa Persia", correct: "Halo / Salam sejahtera", options: ["Halo / Salam sejahtera", "Selamat tinggal", "Terima kasih", "Di mana?"] },
            { script: "ممنون (Mamnun)", translit: "/mam-nun/", hint: "Ungkapan terima kasih sopan", correct: "Terima kasih", options: ["Sama-sama", "Terima kasih", "Permisi", "Bagus sekali"] },
            { script: "کتاب (Ketāb)", translit: "/ke-taab/", hint: "Sumber ilmu pengetahuan tertulis", correct: "Buku", options: ["Buku", "Rumah", "Langit", "Bintang"] },
            { script: "آب (Āb)", translit: "/aab/", hint: "Sumber kehidupan di bumi", correct: "Air", options: ["Tanah", "Udara", "Air", "Cahaya"] },
            { script: "بله / نه (Bale / Na)", translit: "/ba-le / na/", hint: "Jawaban dasar ya dan tidak", correct: "Ya / Tidak", options: ["Ya / Tidak", "Pagi / Sore", "Besar / Kecil", "Cepat / Lambat"] }
        ],
        A2: [
            { script: "حال شما چطور است؟", translit: "/haal-e syo-maa che-tor ast/", hint: "Menanyakan kabar secara formal", correct: "Apa kabar Anda?", options: ["Apa kabar Anda?", "Dari mana asal Anda?", "Berapa umur Anda?", "Siapa nama Anda?"] },
            { script: "امروز هوا خیلی خوب است", translit: "/em-ruz ha-vaa khei-li khub ast/", hint: "Kalimat deskripsi cuaca harian", correct: "Hari ini cuacanya sangat baik", options: ["Hari ini sangat dingin", "Hari ini cuacanya sangat baik", "Besok hari libur", "Jalanan sangat ramai"] },
            { script: "من دانش‌آموز هستم", translit: "/man daa-nesy aa-muz has-tam/", hint: "Memperkenalkan status pelajar", correct: "Saya adalah seorang pelajar", options: ["Saya adalah seorang guru", "Saya adalah seorang pelajar", "Saya tinggal di Tehran", "Saya suka membaca"] },
            { script: "این غذا بسیار خوشمزه است", translit: "/in gha-zaa bes-yaar khosy-ma-ze ast/", hint: "Ungkapan saat menikmati hidangan", correct: "Makanan ini sangat lezat", options: ["Minuman ini manis", "Makanan ini sangat lezat", "Harga makanan ini murah", "Meja ini bersih"] },
            { script: "لطفاً راهنمایی کنید", translit: "/lot-fan raah-na-maa-i ko-nid/", hint: "Meminta petunjuk dengan sopan", correct: "Tolong berikan petunjuk / bantu saya", options: ["Tolong berikan petunjuk / bantu saya", "Silakan duduk di sini", "Terima kasih atas waktunya", "Sampai bertemu besok"] }
        ],
        B1: [
            { script: "دانش چراغ راه زندگی است", translit: "/daa-nesy che-raagh-e raah-e zen-de-gi ast/", hint: "Ungkapan tentang keutamaan ilmu", correct: "Ilmu adalah pelita jalan kehidupan", options: ["Harta adalah sumber kebahagiaan", "Ilmu adalah pelita jalan kehidupan", "Waktu lebih berharga dari emas", "Persahabatan butuh kejujuran"] },
            { script: "همکاری و همبستگی", translit: "/ham-kaa-ri va ham-bas-te-gi/", hint: "Kosakata sosial kemasyarakatan", correct: "Kerja sama dan solidaritas", options: ["Persaingan dan kemajuan", "Kerja sama dan solidaritas", "Kebebasan dan keadilan", "Sejarah dan geografi"] },
            { script: "باید به نظرات دیگران احترام بگذاریم", translit: "/baa-yad be na-za-raat-e di-ga-raan eh-te-raam be-go-zaa-rim/", hint: "Etika berdiskusi", correct: "Kita harus menghormati pendapat orang lain", options: ["Kita harus menyampaikan laporan ini", "Kita harus menghormati pendapat orang lain", "Mereka telah menyelesaikan tugasnya", "Setiap orang memiliki tujuan berbeda"] },
            { script: "میراث تمدن اسلامی", translit: "/mi-raas-e ta-mad-don-e es-laa-mi/", hint: "Frasa sejarah peradaban", correct: "Warisan peradaban Islam", options: ["Sastra klasik Persia", "Warisan peradaban Islam", "Arsitektur modern", "Perdagangan jalur sutra"] },
            { script: "مسئولیت‌پذیری", translit: "/mas-u-li-yat pa-zi-ri/", hint: "Sifat kepemimpinan", correct: "Sikap bertanggung jawab", options: ["Kemampuan beradaptasi", "Sikap bertanggung jawab", "Ketelitian bekerja", "Keberanian berbicara"] }
        ],
        B2: [
            { script: "توسعه پایدار", translit: "/tow-se-e paa-ye-daar/", hint: "Istilah pembangunan & lingkungan", correct: "Pembangunan berkelanjutan", options: ["Pertumbuhan ekonomi", "Pembangunan berkelanjutan", "Kesejahteraan sosial", "Perencanaan kota"] },
            { script: "تفکر انتقادی", translit: "/ta-fak-kor-e en-te-ghaa-di/", hint: "Istilah akademik & filsafat", correct: "Pemikiran kritis", options: ["Pemikiran kritis", "Penelitian ilmiah", "Analisis statistik", "Pendidikan karakter"] },
            { script: "گفت‌وگوی میان‌فرهنگی", translit: "/gof-to-gu-ye mi-yaan far-han-gi/", hint: "Hubungan antarbudaya", correct: "Dialog antarbudaya", options: ["Pertukaran pelajar", "Dialog antarbudaya", "Kerja sama ekonomi", "Pelestarian bahasa"] },
            { script: "پژوهش‌های بنیادین", translit: "/pa-zhu-hesy-haa-ye bon-yaa-din/", hint: "Dunia riset & universitas", correct: "Penelitian-penelitian fundamental", options: ["Kebijakan luar negeri", "Penelitian-penelitian fundamental", "Teknologi terapan", "Sejarah kontemporer"] },
            { script: "عدالت اجتماعی", translit: "/e-daa-lat-e ej-te-maa-i/", hint: "Konsep utama dalam pemikiran Islam & Persia", correct: "Keadilan sosial", options: ["Keadilan sosial", "Kedaulatan hukum", "Persatuan nasional", "Kebebasan berpendapat"] }
        ],
        C1: [
            { script: "حکمت و فلسفه اشراق", translit: "/hek-mat va fal-sa-fe-ye esy-raagh/", hint: "Tradisi filsafat Suhrawardi di Persia", correct: "Hikmah dan filsafat iluminasi (pencerahan)", options: ["Ilmu falak dan astronomi kuno", "Hikmah dan filsafat iluminasi (pencerahan)", "Sastra epik dan kepahlawanan", "Hukum tata negara klasik"] },
            { script: "بصیرت و دوراندیشی", translit: "/ba-si-rat va dur-an-di-syi/", hint: "Diksi kepemimpinan tingkat tinggi", correct: "Mata batin yang tajam dan pandangan jauh ke depan", options: ["Keberanian dalam menghadapi krisis", "Mata batin yang tajam dan pandangan jauh ke depan", "Kefasihan dalam berpidato", "Ketekunan dalam menuntut ilmu"] },
            { script: "تحول بنیادین", translit: "/ta-hav-vol-e bon-yaa-din/", hint: "Istilah pembaruan sistemik", correct: "Transformasi fundamental / mendasar", options: ["Stabilitas jangka panjang", "Transformasi fundamental / mendasar", "Kesepakatan multilateral", "Perkembangan bertahap"] },
            { script: "انسان‌شناسی", translit: "/en-saan sye-naa-si/", hint: "Cabang ilmu humaniora", correct: "Antropologi (ilmu tentang manusia)", options: ["Sosiologi perkotaan", "Antropologi (ilmu tentang manusia)", "Psikologi perkembangan", "Arkeologi Timur Tengah"] },
            { script: "وحدت امت اسلامی", translit: "/vah-dat-e om-mat-e es-laa-mi/", hint: "Konsep persatuan umat", correct: "Persatuan umat Islam", options: ["Kebangkitan sastra Persia", "Persatuan umat Islam", "Sejarah kekhalifahan", "Peradaban Andalusia"] }
        ],
        C2: [
            { script: "بنی‌آدم اعضای یکدیگرند", translit: "/ba-ni aa-dam a'-zaa-ye yek-di-ga-rand/", hint: "Syair abadi Sa'di Shirazi (Gulistan)", correct: "Anak cucu Adam adalah bagian tubuh satu sama lain", options: ["Ilmu tanpa amal bagaikan lebah tanpa madu", "Anak cucu Adam adalah bagian tubuh satu sama lain", "Kesabaran adalah kunci segala pintu", "Dunia ini hanyalah persinggahan sementara"] },
            { script: "توانا بود هر که دانا بود", translit: "/ta-vaa-naa bo-vad har ke daa-naa bo-vad/", hint: "Bait klasik Ferdowsi (Shahnameh)", correct: "Berdayalah siapa saja yang berilmu pengetahuan", options: ["Berdayalah siapa saja yang berilmu pengetahuan", "Keadilan adalah mahkota seorang raja", "Kejujuran menyelamatkan manusia", "Waktu tidak akan pernah kembali"] },
            { script: "ادب از که آموختی؟ از بی‌ادبان", translit: "/a-dab az ke aa-mukh-ti? az bi-a-da-baan/", hint: "Aforisma hikmah Luqman al-Hakim dalam sastra Persia", correct: "Dari siapa engkau belajar adab? Dari orang-orang yang tidak beradab", options: ["Dari siapa engkau belajar adab? Dari orang-orang yang tidak beradab", "Diam adalah emas bagi orang bijak", "Hargailah gurumu melebihi hartamu", "Ilmu itu cahaya di dalam hati"] },
            { script: "عاقبت جوینده یابنده بود", translit: "/aa-ghe-bat ju-yan-de yaa-ban-de bo-vad/", hint: "Pepatah klasik Persia", correct: "Pada akhirnya, orang yang bersungguh-sungguh mencari pasti akan menemukan", options: ["Pada akhirnya, orang yang bersungguh-sungguh mencari pasti akan menemukan", "Air yang tenang memiliki dasar yang dalam", "Setiap kesulitan pasti disertai kemudahan", "Kebaikan akan selalu dikenang"] },
            { script: "سخن کز دل برآید لاجرم بر دل نشیند", translit: "/so-khan kaz del bar-aa-yad laa-ja-ram bar del ne-syi-nad/", hint: "Ungkapan retorika sastra Persia tinggi", correct: "Kata-kata yang keluar dari hati pasti akan menyentuh hati", options: ["Kata-kata yang keluar dari hati pasti akan menyentuh hati", "Perkataan yang bijak lebih tajam dari pedang", "Keindahan syair terletak pada maknanya", "Orang berilmu dikenal dari ketenangannya"] }
        ]
    },
    he: {
        A1: [
            { script: "שָׁלוֹם (Shalom)", translit: "/sya-lom/", hint: "Berakar kata sama dengan 'Salam' dalam Arab", correct: "Damai / Halo", options: ["Damai / Halo", "Terima kasih", "Buku", "Malam"] },
            { script: "תּוֹדָה (Todah)", translit: "/to-dah/", hint: "Ucapan terima kasih dalam bahasa Ibrani", correct: "Terima kasih", options: ["Maaf", "Terima kasih", "Tolong", "Sampai jumpa"] },
            { script: "סֵפֶר (Sefer)", translit: "/se-fer/", hint: "Benda berisi lembaran tulisan", correct: "Buku", options: ["Pintu", "Buku", "Kota", "Air"] },
            { script: "מַיִם (Mayim)", translit: "/ma-yim/", hint: "Berakar semitik sama dengan 'Ma'un' (Arab)", correct: "Air", options: ["Roti", "Garam", "Air", "Api"] },
            { script: "כֵּן / לֹא (Ken / Lo)", translit: "/ken / lo/", hint: "Kata ya dan tidak dasar", correct: "Ya / Tidak", options: ["Ya / Tidak", "Hari / Malam", "Besar / Kecil", "Atas / Bawah"] }
        ],
        A2: [
            { script: "מַה שְׁלוֹמְךָ? (Mah shlomcha?)", translit: "/mah sy-lom-kha/", hint: "Menanyakan kabar kepada laki-laki", correct: "Apa kabarmu?", options: ["Apa kabarmu?", "Siapa namamu?", "Di mana kamu tinggal?", "Berapa harganya?"] },
            { script: "בְּבַקָּשָׁה (Bevakasha)", translit: "/be-va-ka-sya/", hint: "Kata sopan untuk 'silakan' atau 'tolong'", correct: "Silakan / Tolong", options: ["Permisi", "Silakan / Tolong", "Selamat pagi", "Sampai nanti"] },
            { script: "אֲנִי לומֵד שָׂפָה חֲדָשָׁה", translit: "/a-ni lo-med sa-fa kha-da-sya/", hint: "Kalimat aktivitas belajar", correct: "Saya sedang belajar bahasa baru", options: ["Saya sedang membaca buku sejarah", "Saya sedang belajar bahasa baru", "Saya pergi ke perpustakaan", "Saya menulis surat"] },
            { script: "הַיּוֹם יוֹם יָפֶה", translit: "/ha-yom yom ya-fe/", hint: "Ungkapan tentang hari yang cerah", correct: "Hari ini adalah hari yang indah", options: ["Hari ini hujan turun", "Hari ini adalah hari yang indah", "Besok hari Sabtu", "Malam ini sangat dingin"] },
            { script: "אֵיפֹה הַסִּפְרִיָּה?", translit: "/ei-fo ha-sif-ri-ya/", hint: "Menanyakan lokasi tempat belajar", correct: "Di mana perpustakaan?", options: ["Di mana stasiun?", "Di mana perpustakaan?", "Kapan sekolah buka?", "Siapa guru kita?"] }
        ],
        B1: [
            { script: "חָכְמָה וּבִינָה (Chochmah u-Binah)", translit: "/khokh-ma u-vi-na/", hint: "Dua istilah klasik tentang kecerdasan", correct: "Kebijaksanaan dan pemahaman", options: ["Kekuatan dan keberanian", "Kebijaksanaan dan pemahaman", "Keadilan dan kedamaian", "Sejarah dan budaya"] },
            { script: "לִלְמוֹד מִן הֶעָבָר", translit: "/lil-mod min he-a-var/", hint: "Frasa refleksi sejarah", correct: "Belajar dari masa lalu", options: ["Melihat ke masa depan", "Belajar dari masa lalu", "Menjaga lingkungan", "Membangun masyarakat"] },
            { script: "שִׁתּוּף פְּעֻלָּה (Shituf pe'ulah)", translit: "/syi-tuf pe-u-la/", hint: "Kosakata organisasi & sosial", correct: "Kerja sama / Kolaborasi", options: ["Perdebatan sengit", "Kerja sama / Kolaborasi", "Keputusan sepihak", "Peraturan baru"] },
            { script: "הַשְׂכָּלָה גְּבוֹהָה", translit: "/has-ka-la ge-vo-ha/", hint: "Istilah dunia akademik", correct: "Pendidikan tinggi", options: ["Pendidikan dasar", "Pendidikan tinggi", "Ilmu pengetahuan alam", "Sastra klasik"] },
            { script: "אַחְרָיוּת חֶבְרָתִית", translit: "/akh-ra-yut khev-ra-tit/", hint: "Etika bermasyarakat", correct: "Tanggung jawab sosial", options: ["Kebebasan individu", "Tanggung jawab sosial", "Ekonomi pasar", "Hubungan luar negeri"] }
        ],
        B2: [
            { script: "פִּתּוּחַ בַּר-קַיָּמָא", translit: "/pi-tu-akh bar ka-ya-ma/", hint: "Istilah pembangunan modern", correct: "Pembangunan berkelanjutan", options: ["Pembangunan berkelanjutan", "Pertumbuhan teknologi", "Reformasi pendidikan", "Keseimbangan alam"] },
            { script: "חֲשִׁיבָה בִּקּוֹרְתִּית", translit: "/kha-syi-va bi-kor-tit/", hint: "Kemampuan analisis", correct: "Berpikir kritis", options: ["Berpikir kreatif", "Berpikir kritis", "Penelitian lapangan", "Diskusi terbuka"] },
            { script: "דּוּ-שִׂיחַ בֵּין-תַּרְבּוּתִי", translit: "/du-si-akh bein tar-bu-ti/", hint: "Komunikasi antarperadaban", correct: "Dialog antarbudaya", options: ["Dialog antarbudaya", "Sejarah kuno", "Sastra perbandingan", "Hukum internasional"] },
            { script: "מֶחְקָר מַדָּעִי", translit: "/mekh-kar ma-da-i/", hint: "Aktivitas universitas & sains", correct: "Penelitian ilmiah", options: ["Teori filsafat", "Penelitian ilmiah", "Pengamatan bintang", "Teknologi informasi"] },
            { script: "הַגָּעָה לְהַסְכָּמָה", translit: "/ha-ga-a le-has-ka-ma/", hint: "Istilah diplomasi & negosiasi", correct: "Mencapai kesepakatan", options: ["Mencapai kesepakatan", "Mengajukan pertanyaan", "Menyelesaikan laporan", "Membuka sidang"] }
        ],
        C1: [
            { script: "תּוֹלְדוֹת הַצִּיוִילִיזַצְיָה", translit: "/tol-dot ha-tsi-vi-li-zats-ya/", hint: "Kajian sejarah tingkat lanjut", correct: "Sejarah peradaban", options: ["Sejarah peradaban", "Filsafat bahasa", "Geografi politik", "Antropologi budaya"] },
            { script: "הֲבָנָה מַעֲמִיקָה", translit: "/ha-va-na ma-a-mi-ka/", hint: "Penguasaan konsep intelektual", correct: "Pemahaman yang mendalam", options: ["Penjelasan singkat", "Pemahaman yang mendalam", "Perbedaan mendasar", "Kesimpulan sementara"] },
            { script: "פִילוֹסוֹפְיָה וְאֶתִיקָה", translit: "/fi-lo-sof-ya ve-e-ti-ka/", hint: "Cabang pemikiran klasik", correct: "Filsafat dan etika", options: ["Logika dan matematika", "Filsafat dan etika", "Sastra dan seni", "Hukum dan politik"] },
            { script: "חֹפֶשׁ הַמַּחְשָׁבָה", translit: "/kho-fesy ha-makh-sya-va/", hint: "Konsep hak intelektual", correct: "Kebebasan berpikir", options: ["Kebebasan berpikir", "Keadilan sosial", "Ketertiban umum", "Kedaulatan negara"] },
            { script: "רְאִיַּת הַנּוֹלָד", translit: "/re-i-yat ha-no-lad/", hint: "Idiom klasik tentang kebijaksanaan", correct: "Kemampuan melihat konsekuensi masa depan (visioner)", options: ["Kemampuan melihat konsekuensi masa depan (visioner)", "Mengingat peristiwa masa lalu", "Menilai sesuatu dari luarnya", "Berbicara dengan penuh semangat"] }
        ],
        C2: [
            { script: "אֵיזֶהוּ חָכָם? הַלּוֹמֵד מִכָּל אָדָם", translit: "/ei-ze-hu kha-kham? ha-lo-med mi-kol a-dam/", hint: "Aforisma klasik hikmah Semitik", correct: "Siapakah orang yang bijak? Ia yang belajar dari setiap manusia", options: ["Siapakah orang yang bijak? Ia yang belajar dari setiap manusia", "Diam adalah pagar bagi kebijaksanaan", "Ilmu lebih berharga daripada mutiara", "Kebenaran akan selalu menemukan jalannya"] },
            { script: "סְיָג לַחָכְמָה שְׁתִיקָה", translit: "/syag la-khokh-ma sy-ti-ka/", hint: "Pepatah klasik tentang menjaga lisan", correct: "Pagar pelindung kebijaksanaan adalah diam (menjaga lisan)", options: ["Pagar pelindung kebijaksanaan adalah diam (menjaga lisan)", "Kata-kata bijak menenangkan jiwa", "Jangan menunda pekerjaan hari ini", "Kesabaran membuahkan hasil manis"] },
            { script: "לֹא הַמִּדְרָשׁ עִקָּר אֶלָּא הַמַּעֲשֶׂה", translit: "/lo ha-mid-rasy i-kar e-la ha-ma-a-se/", hint: "Ungkapan klasik tentang teori vs amal", correct: "Bukan sekadar teori yang utama, melainkan amal perbuatan nyata", options: ["Bukan sekadar teori yang utama, melainkan amal perbuatan nyata", "Menuntut ilmu adalah kewajiban sepanjang hayat", "Setiap awal pasti memiliki akhir", "Keadilan adalah fondasi dunia"] },
            { script: "אֱמוֹר מְעַט וַעֲשֵׂה הַרְבֵּה", translit: "/e-mor me-at va-a-se har-be/", hint: "Nasihat etika klasik", correct: "Bicaralah sedikit dan bekerjalah dengan banyak karya", options: ["Bicaralah sedikit dan bekerjalah dengan banyak karya", "Dengarkanlah nasihat orang tua", "Hargailah waktu yang diberikan kepadamu", "Kejujuran adalah mahkota kemuliaan"] },
            { script: "דַּע מֵאַיִן בָּאתָ וּלְאָן אַתָּה הוֹלֵךְ", translit: "/da me-a-yin ba-ta u-le-an a-ta ho-lekh/", hint: "Refleksi filosofis klasik", correct: "Ketahuilah dari mana engkau berasal dan ke mana engkau akan pergi", options: ["Ketahuilah dari mana engkau berasal dan ke mana engkau akan pergi", "Dunia adalah jembatan menuju keabadian", "Janganlah engkau sombong atas ilmu yang dimiliki", "Kebaikan kecil lebih baik daripada niat besar tanpa aksi"] }
        ]
    },
    zh: {
        A1: [
            { script: "你好 (Nǐ hǎo)", translit: "/ni hao/", hint: "Sapaan paling dasar dalam bahasa Mandarin", correct: "Halo / Apa kabar", options: ["Halo / Apa kabar", "Terima kasih", "Selamat tidur", "Nama saya"] },
            { script: "谢谢 (Xièxie)", translit: "/sye-sye/", hint: "Ungkapan terima kasih", correct: "Terima kasih", options: ["Sama-sama", "Terima kasih", "Maaf", "Tidak apa-apa"] },
            { script: "书 (Shū)", translit: "/syu/", hint: "Benda yang dibaca saat belajar", correct: "Buku", options: ["Pena", "Buku", "Kertas", "Tas"] },
            { script: "水 (Shuǐ)", translit: "/syuei/", hint: "Minuman alami yang jernih", correct: "Air", options: ["Teh", "Nasi", "Air", "Api"] },
            { script: "是 / 不是 (Shì / Bù shì)", translit: "/syi / bu syi/", hint: "Konfirmasi ya dan bukan", correct: "Ya / Bukan", options: ["Ya / Bukan", "Besar / Kecil", "Banyak / Sedikit", "Pagi / Malam"] }
        ],
        A2: [
            { script: "你叫什么名字？(Nǐ jiào shénme míngzi?)", translit: "/ni jiao syen-me ming-zi/", hint: "Menanyakan identitas dasar", correct: "Siapa namamu?", options: ["Siapa namamu?", "Berapa umurmu?", "Kamu tinggal di mana?", "Apa pekerjaanmu?"] },
            { script: "今天天气很好 (Jīntiān tiānqì hěn hǎo)", translit: "/jin-thian thian-chi hen hao/", hint: "Percakapan tentang cuaca", correct: "Hari ini cuacanya sangat bagus", options: ["Hari ini sangat panas", "Hari ini cuacanya sangat bagus", "Besok akan turun hujan", "Saya suka musim semi"] },
            { script: "我是学生 (Wǒ shì xuéshēng)", translit: "/wo syi syue-syeng/", hint: "Memperkenalkan diri sebagai pelajar", correct: "Saya adalah seorang pelajar", options: ["Saya adalah seorang dokter", "Saya adalah seorang pelajar", "Saya guru bahasa Mandarin", "Dia teman sekelas saya"] },
            { script: "请问，图书馆在哪里？", translit: "/ching-wen, thu-syu-guan zai na-li/", hint: "Bertanya arah dengan sopan", correct: "Permisi, di mana perpustakaan?", options: ["Permisi, di mana perpustakaan?", "Jam berapa perpustakaan tutup?", "Apakah buku ini milikmu?", "Bagaimana cara pergi ke bandara?"] },
            { script: "这个菜很好吃 (Zhège cài hěn hǎochī)", translit: "/zhe-ge chai hen hao-chi/", hint: "Memuji rasa masakan", correct: "Masakan ini sangat enak", options: ["Teh ini sangat harum", "Masakan ini sangat enak", "Harganya terlalu mahal", "Restoran ini sangat besar"] }
        ],
        B1: [
            { script: "知识就是力量 (Zhīshì jiùshì lìliàng)", translit: "/zhi-syi jiu-syi li-liang/", hint: "Ungkapan tentang pentingnya pengetahuan", correct: "Pengetahuan adalah kekuatan", options: ["Waktu adalah uang", "Pengetahuan adalah kekuatan", "Kesehatan adalah harta utama", "Persahabatan butuh kepercayaan"] },
            { script: "互相尊重 (Hùxiāng zūnzhòng)", translit: "/hu-syiang zun-zhong/", hint: "Nilai etika dalam pergaulan", correct: "Saling menghormati", options: ["Saling membantu", "Saling menghormati", "Bekerja keras", "Berpikir positif"] },
            { script: "保护环境很重要", translit: "/bao-hu huan-jing hen zhong-yao/", hint: "Topik kepedulian lingkungan", correct: "Melindungi lingkungan sangatlah penting", options: ["Melindungi lingkungan sangatlah penting", "Teknologi mengubah cara belajar", "Ekonomi global terus berkembang", "Olahraga menjaga kesehatan tubuh"] },
            { script: "文化交流 (Wénhuà jiāoliú)", translit: "/wen-hua jiao-liu/", hint: "Istilah hubungan antarbangsa", correct: "Pertukaran budaya", options: ["Sejarah kuno", "Pertukaran budaya", "Perdagangan bebas", "Pendidikan dasar"] },
            { script: "承担责任 (Chéngdān zérèn)", translit: "/cheng-dan ze-ren/", hint: "Frasa tentang kedewasaan sikap", correct: "Memikul tanggung jawab", options: ["Menghadapi kesulitan", "Memikul tanggung jawab", "Mencapai kesuksesan", "Mengambil keputusan"] }
        ],
        B2: [
            { script: "可持续发展 (Kě chíxù fāzhǎn)", translit: "/khe chi-syu fa-zhan/", hint: "Istilah pembangunan modern (HSK 5)", correct: "Pembangunan berkelanjutan", options: ["Pembangunan berkelanjutan", "Inovasi teknologi", "Reformasi pendidikan", "Kesejahteraan masyarakat"] },
            { script: "批判性思维 (Pīpànxìng sīwéi)", translit: "/phi-phan-sying si-wei/", hint: "Keterampilan analisis akademik", correct: "Berpikir kritis", options: ["Berpikir logis", "Berpikir kritis", "Penelitian ilmiah", "Kecerdasan buatan"] },
            { script: "丝绸之路 (Sīchóu zhī Lù)", translit: "/si-chou zhi lu/", hint: "Jalur sejarah yang menghubungkan Tiongkok & Dunia Islam", correct: "Jalur Sutra", options: ["Tembok Besar", "Jalur Sutra", "Sungai Kuning", "Kota Terlarang"] },
            { script: "达成共识 (Dáchéng gòngshí)", translit: "/da-cheng gong-syi/", hint: "Istilah diplomasi & musyawarah", correct: "Mencapai konsensus / kesepakatan bersama", options: ["Mencapai konsensus / kesepakatan bersama", "Mengajukan usulan baru", "Menyelesaikan perdebatan", "Memperkuat kerja sama"] },
            { script: "潜移默化 (Qiányímòhuà)", translit: "/chian-yi-mo-hua/", hint: "Chengyu (idiom) pendidikan karakter", correct: "Pengaruh halus yang meresap secara perlahan", options: ["Perubahan yang terjadi secara tiba-tiba", "Pengaruh halus yang meresap secara perlahan", "Usaha keras yang membuahkan hasil", "Keberanian menghadapi rintangan"] }
        ],
        C1: [
            { script: "文明互鉴 (Wénmíng hùjiàn)", translit: "/wen-ming hu-jian/", hint: "Konsep hubungan antarperadaban (HSK 6)", correct: "Saling belajar antarperadaban", options: ["Saling belajar antarperadaban", "Sejarah dinasti kuno", "Filsafat alam semesta", "Tata kelola pemerintahan"] },
            { script: "高瞻远瞩 (Gāozhān-yuǎnzhǔ)", translit: "/gao-zhan yuan-zhu/", hint: "Chengyu tentang visi kepemimpinan", correct: "Berpandangan jauh ke depan (visioner)", options: ["Berpandangan jauh ke depan (visioner)", "Berbicara dengan penuh wibawa", "Bekerja dengan sangat teliti", "Menjaga tradisi leluhur"] },
            { script: "实事求是 (Shíshì-qiúshì)", translit: "/syi-syi chiu-syi/", hint: "Idiom metodologi ilmiah & kebenaran", correct: "Mencari kebenaran berdasarkan fakta nyata", options: ["Mencari kebenaran berdasarkan fakta nyata", "Mengutamakan kepentingan bersama", "Menjaga keseimbangan alam", "Menghormati pendapat para ahli"] },
            { script: "深思熟虑 (Shēnsī-shúlǜ)", translit: "/syen-si syu-lyu/", hint: "Idiom pengambilan keputusan strategis", correct: "Mempertimbangkan dengan matang dan mendalam", options: ["Bertindak cepat tanpa ragu", "Mempertimbangkan dengan matang dan mendalam", "Menyampaikan gagasan secara terbuka", "Menghadapi masalah dengan tenang"] },
            { script: "博大精深 (Bódà-jīngshēn)", translit: "/bo-da jing-syen/", hint: "Deskripsi keluasan ilmu & budaya", correct: "Luas dan sangat mendalam (tentang ilmu/budaya)", options: ["Luas dan sangat mendalam (tentang ilmu/budaya)", "Sederhana namun bermakna", "Kuno namun tetap relevan", "Tegas dan penuh keadilan"] }
        ],
        C2: [
            { script: "千里之行，始于足下", translit: "/chian-li zhi sying, syi yu zu syia/", hint: "Pepatah klasik Laozi (Tao Te Ching)", correct: "Perjalanan seribu mil dimulai dari satu langkah pertama", options: ["Perjalanan seribu mil dimulai dari satu langkah pertama", "Air yang menetes terus-menerus melubangi batu", "Langit dan bumi menjadi saksi kebenaran", "Orang bijak tidak pernah menyombongkan dirinya"] },
            { script: "学而不思则罔，思而不学则殆", translit: "/syue er bu si ze wang, si er bu syue ze dai/", hint: "Aforisma klasik Konfusius (Lunyu)", correct: "Belajar tanpa berpikir itu sia-sia, berpikir tanpa belajar itu berbahaya", options: ["Belajar tanpa berpikir itu sia-sia, berpikir tanpa belajar itu berbahaya", "Membaca sepuluh ribu buku dan menempuh sepuluh ribu mil", "Guru membuka pintu, tetapi murid harus masuk sendiri", "Kebaikan akan dibalas dengan kebaikan"] },
            { script: "己所不欲，勿施于人", translit: "/ji suo bu yu, wu syi yu ren/", hint: "Kaidah emas etika universal Tiongkok klasik", correct: "Apa yang tidak engkau inginkan menimpa dirimu, jangan lakukan kepada orang lain", options: ["Apa yang tidak engkau inginkan menimpa dirimu, jangan lakukan kepada orang lain", "Hormati orang yang lebih tua dan sayangi yang lebih muda", "Kesetiaan dan kejujuran adalah dasar persahabatan", "Kesabaran dalam sesaat menghindarkan penyesalan seratus hari"] },
            { script: "海纳百川，有容乃大", translit: "/hai na bai chuan, you rong nai da/", hint: "Kaligrafi klasik Lin Zexu tentang kelapangan dada", correct: "Samudra menampung ratusan sungai; keluasan hati melahirkan kebesaran", options: ["Samudra menampung ratusan sungai; keluasan hati melahirkan kebesaran", "Gunung tinggi menjulang menembus awan", "Angin kencang menguji kekuatan rumput", "Bulan purnama menerangi malam yang gelap"] },
            { script: "天行健，君子以自强不息", translit: "/thian sying jian, jun-zi yi zi-chiang bu syi/", hint: "Kutipan klasik I Ching (Kitab Perubahan)", correct: "Semesta bergerak penuh daya; insan mulia senantiasa menguatkan diri tanpa henti", options: ["Semesta bergerak penuh daya; insan mulia senantiasa menguatkan diri tanpa henti", "Ketenangan air mencerminkan kejernihan langit", "Setiap musibah menyimpan benih keberuntungan", "Kebijaksanaan sejati lahir dari pengalaman panjang"] }
        ]
    }
};

let langActiveCode = 'tr';
let langActiveLevel = 'A1';
let langQuestionIndex = 0;
let langHearts = 3;
let langTotalXP = parseInt(localStorage.getItem('luqman_lang_xp') || '0', 10);
let langCompletedLevels = JSON.parse(localStorage.getItem('luqman_lang_completed') || '{}');
let langAnsweredCurrent = false;

function perbaruiStreakHarian() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const lastDate = localStorage.getItem('luqman_lang_last_date');
    let streak = parseInt(localStorage.getItem('luqman_lang_streak') || '1', 10);

    if (lastDate && lastDate !== todayStr) {
        const diffDays = Math.round((new Date(todayStr) - new Date(lastDate)) / 86400000);
        if (diffDays === 1) {
            streak += 1;
        } else if (diffDays > 1) {
            streak = 1;
        }
    }
    localStorage.setItem('luqman_lang_last_date', todayStr);
    localStorage.setItem('luqman_lang_streak', String(streak));

    const streakEl = document.getElementById('lang-streak-count');
    if (streakEl) streakEl.textContent = streak;
}

function bukaLanguageApp() {
    sembunyikanSemuaHalaman();
    document.getElementById('language-page').classList.remove('hidden-page');
    window.scrollTo(0, 0);

    perbaruiStreakHarian();
    document.getElementById('lang-xp-count').textContent = langTotalXP;

    const firstLangBtn = document.querySelector('#target-lang-tabs .target-lang-btn');
    pilihBahasaBelajar('tr', firstLangBtn);
}

function tutupLanguageApp() {
    bukaTabUtama('projects');
}

function gantiModeAlLisan(mode) {
    const quizView = document.getElementById('al-lisan-quiz-view');
    const dictView = document.getElementById('al-lisan-dict-view');
    const btnQuiz = document.getElementById('btn-mode-quiz');
    const btnDict = document.getElementById('btn-mode-dict');

    if (mode === 'dict') {
        quizView.classList.add('hidden');
        dictView.classList.remove('hidden');
        btnQuiz.classList.remove('active');
        btnDict.classList.add('active');
        renderKamusBahasa();
    } else {
        dictView.classList.add('hidden');
        quizView.classList.remove('hidden');
        btnDict.classList.remove('active');
        btnQuiz.classList.add('active');
    }
}

function pilihBahasaBelajar(kode, btnEl) {
    langActiveCode = kode;
    document.querySelectorAll('#target-lang-tabs .target-lang-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    perbaruiBadgeLevelSelesai();
    mulaiUlangPelajaran();
    renderKamusBahasa();
}

function pilihLevelCEFR(level, btnEl) {
    langActiveLevel = level;
    document.querySelectorAll('#cefr-level-bar .cefr-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    mulaiUlangPelajaran();
}

function perbaruiBadgeLevelSelesai() {
    document.querySelectorAll('#cefr-level-bar .cefr-btn').forEach(btn => {
        const lvl = btn.getAttribute('data-level');
        const key = `${langActiveCode}_${lvl}`;
        if (langCompletedLevels[key]) {
            btn.classList.add('completed');
        } else {
            btn.classList.remove('completed');
        }
    });
}

function mulaiUlangPelajaran() {
    langQuestionIndex = 0;
    langHearts = 3;
    langAnsweredCurrent = false;

    document.getElementById('lesson-stage-card').classList.remove('hidden');
    document.getElementById('lesson-summary-card').classList.add('hidden');
    perbaruiHeaderBelajar();
    renderSoalBahasa();
}

function perbaruiHeaderBelajar() {
    document.getElementById('lang-xp-count').textContent = langTotalXP;
    const heartsStr = langHearts > 0 ? '❤️'.repeat(langHearts) : '💔';
    document.getElementById('lang-hearts-display').textContent = heartsStr;

    const daftarSoal = BANK_SOAL_BAHASA[langActiveCode][langActiveLevel] || [];
    const totalSoal = daftarSoal.length;
    const persen = totalSoal > 0 ? Math.round((langQuestionIndex / totalSoal) * 100) : 0;

    document.getElementById('lesson-progress-fill').style.width = persen + '%';
    document.getElementById('lesson-step-label').textContent = `Soal ${Math.min(langQuestionIndex + 1, totalSoal)} / ${totalSoal}`;
    document.getElementById('lesson-mode-badge').textContent = `LEVEL ${langActiveLevel} • KOSAKATA & KUIS`;
}

function renderSoalBahasa() {
    const daftarSoal = BANK_SOAL_BAHASA[langActiveCode][langActiveLevel] || [];
    const soal = daftarSoal[langQuestionIndex];
    if (!soal) return;

    langAnsweredCurrent = false;
    document.getElementById('lesson-feedback-banner').classList.add('hidden');
    document.getElementById('foreign-script').textContent = soal.script;
    document.getElementById('foreign-translit').textContent = soal.translit;
    document.getElementById('foreign-hint').textContent = `💡 ${soal.hint}`;

    const grid = document.getElementById('quiz-options-grid');
    grid.innerHTML = '';

    soal.options.forEach(opsi => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt-btn';
        btn.textContent = opsi;
        btn.onclick = () => cekJawabanBahasa(opsi, btn);
        grid.appendChild(btn);
    });
}

function ucapkanTeksAsing(teksAsli) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    // Ambil teks utama sebelum tanda kurung transliterasi jika ada
    const bersih = teksAsli.split('(')[0].trim();
    const utterance = new SpeechSynthesisUtterance(bersih);
    utterance.lang = KODE_SUARA_TTS[langActiveCode] || 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}

function ucapkanKataAktif() {
    const daftarSoal = BANK_SOAL_BAHASA[langActiveCode][langActiveLevel] || [];
    const soal = daftarSoal[langQuestionIndex];
    if (soal) ucapkanTeksAsing(soal.script);
}

function cekJawabanBahasa(pilihanUser, btnTerklik) {
    if (langAnsweredCurrent) return;
    langAnsweredCurrent = true;

    const soal = BANK_SOAL_BAHASA[langActiveCode][langActiveLevel][langQuestionIndex];
    const benar = pilihanUser === soal.correct;
    const semuaTombol = document.querySelectorAll('#quiz-options-grid .quiz-opt-btn');

    semuaTombol.forEach(b => {
        b.disabled = true;
        if (b.textContent === soal.correct) {
            b.classList.add('opt-correct');
        }
    });

    const banner = document.getElementById('lesson-feedback-banner');
    const fbTitle = document.getElementById('feedback-title');
    const fbDetail = document.getElementById('feedback-detail');
    banner.classList.remove('hidden', 'fb-success', 'fb-error');

    if (benar) {
        const bonusLevel = (URUTAN_LEVEL_CEFR.indexOf(langActiveLevel) + 1) * 5;
        const poinDidapat = 10 + bonusLevel;
        langTotalXP += poinDidapat;
        localStorage.setItem('luqman_lang_xp', String(langTotalXP));
        banner.classList.add('fb-success');
        fbTitle.textContent = "Mumtaz! Jawaban Benar 🎉";
        fbDetail.textContent = `+${poinDidapat} XP (Bonus Level ${langActiveLevel}) ditambahkan!`;
    } else {
        btnTerklik.classList.add('opt-wrong');
        langHearts = Math.max(0, langHearts - 1);
        banner.classList.add('fb-error');
        fbTitle.textContent = "Kurang Tepat 😅";
        fbDetail.textContent = `Jawaban yang benar adalah: "${soal.correct}"`;
    }

    perbaruiHeaderBelajar();
}

function soalBerikutnya() {
    const daftarSoal = BANK_SOAL_BAHASA[langActiveCode][langActiveLevel] || [];
    const totalSoal = daftarSoal.length;

    if (langHearts <= 0) {
        tampilkanRingkasanBelajar(false);
        return;
    }

    langQuestionIndex++;
    if (langQuestionIndex >= totalSoal) {
        document.getElementById('lesson-progress-fill').style.width = '100%';
        langCompletedLevels[`${langActiveCode}_${langActiveLevel}`] = true;
        localStorage.setItem('luqman_lang_completed', JSON.stringify(langCompletedLevels));
        perbaruiBadgeLevelSelesai();
        tampilkanRingkasanBelajar(true);
    } else {
        perbaruiHeaderBelajar();
        renderSoalBahasa();
    }
}

function tampilkanRingkasanBelajar(sukses) {
    document.getElementById('lesson-stage-card').classList.add('hidden');
    const summary = document.getElementById('lesson-summary-card');
    summary.classList.remove('hidden');

    const btnNextLvl = document.getElementById('btn-next-level');
    const idxSekarang = URUTAN_LEVEL_CEFR.indexOf(langActiveLevel);

    document.getElementById('summary-total-xp').textContent = langTotalXP;
    if (sukses) {
        document.getElementById('summary-icon').textContent = "🏆";
        document.getElementById('summary-title').textContent = `Level ${langActiveLevel} Selesai!`;
        document.getElementById('summary-desc').textContent = `Alhamdulillah! Kamu telah menuntaskan materi tingkat ${langActiveLevel}.`;
        if (idxSekarang < URUTAN_LEVEL_CEFR.length - 1) {
            btnNextLvl.classList.remove('hidden');
            btnNextLvl.textContent = `Lanjut ke Level ${URUTAN_LEVEL_CEFR[idxSekarang + 1]} →`;
        } else {
            btnNextLvl.classList.add('hidden');
        }
    } else {
        document.getElementById('summary-icon').textContent = "💔";
        document.getElementById('summary-title').textContent = "Nyawa Habis!";
        document.getElementById('summary-desc').textContent = "Jangan menyerah menuntut ilmu. Coba ulangi lagi pelajaran ini!";
        btnNextLvl.classList.add('hidden');
    }
}

function lanjutKeLevelBerikutnya() {
    const idxSekarang = URUTAN_LEVEL_CEFR.indexOf(langActiveLevel);
    if (idxSekarang < URUTAN_LEVEL_CEFR.length - 1) {
        const nextLevel = URUTAN_LEVEL_CEFR[idxSekarang + 1];
        const nextBtn = document.querySelector(`#cefr-level-bar .cefr-btn[data-level="${nextLevel}"]`);
        pilihLevelCEFR(nextLevel, nextBtn);
    }
}

// --- FITUR KAMUS KOSAKATA DIGITAL (A1 - C2) ---
function renderKamusBahasa() {
    const grid = document.getElementById('dict-entries-grid');
    const statsEl = document.getElementById('dict-stats-info');
    if (!grid) return;

    const kataKunci = (document.getElementById('dict-search-input')?.value || '').toLowerCase().trim();
    const filterLevel = document.getElementById('dict-level-filter')?.value || 'ALL';

    const bahasaData = BANK_SOAL_BAHASA[langActiveCode] || {};
    let hasilEntri = [];

    URUTAN_LEVEL_CEFR.forEach(lvl => {
        if (filterLevel !== 'ALL' && filterLevel !== lvl) return;
        const list = bahasaData[lvl] || [];
        list.forEach(item => {
            const cocok = !kataKunci ||
                item.script.toLowerCase().includes(kataKunci) ||
                item.translit.toLowerCase().includes(kataKunci) ||
                item.correct.toLowerCase().includes(kataKunci) ||
                item.hint.toLowerCase().includes(kataKunci);
            if (cocok) {
                hasilEntri.push({ level: lvl, ...item });
            }
        });
    });

    if (statsEl) {
        statsEl.textContent = `Menampilkan ${hasilEntri.length} entri kosakata`;
    }

    grid.innerHTML = '';
    if (hasilEntri.length === 0) {
        grid.innerHTML = `<div class="dict-card"><p style="color:#94a3b8;">Tidak ada kosakata yang cocok dengan pencarianmu.</p></div>`;
        return;
    }

    hasilEntri.forEach(entri => {
        const card = document.createElement('div');
        card.className = 'dict-card';
        card.innerHTML = `
            <div class="dict-card-left">
                <span class="dict-level-tag">Level ${escapeHTML(entri.level)}</span>
                <div class="dict-foreign-word">${escapeHTML(entri.script)}</div>
                <div class="dict-translit">${escapeHTML(entri.translit)}</div>
                <div class="dict-meaning">${escapeHTML(entri.correct)}</div>
                <div class="dict-note">💡 ${escapeHTML(entri.hint)}</div>
            </div>
            <button type="button" class="btn-speak-word" title="Dengarkan Pelafalan" onclick="ucapkanTeksAsing('${escapeHTML(entri.script).replace(/'/g, "\\'")}')">🔊</button>
        `;
        grid.appendChild(card);
    });
}


// =================================================================
// 11. FILTER KEAMANAN SYARIAT, SANITASI HTML & INISIALISASI AWAL
// =================================================================
function cekPelanggaranSyariat(inputUser) {
    const q = inputUser.toLowerCase();
    const kataTerlarang = [
        'judi', 'slot', 'togel', 'gacor', 'taruhan',
        'bokep', 'porno', 'porn', 'xxx', 'zina', 'pacaran', 'maksiat',
        'mabuk', 'miras', 'khamr', 'narkoba', 'sabu', 'ganja',
        'bunuh diri', 'self harm', 'silet', 'lukai diri',
        'santet', 'pelet', 'pesugihan', 'dukun', 'ramalan zodiak', 'syirik',
        'hina islam', 'hina allah', 'hina nabi', 'murtad', 'kafirkan',
        'cara mencuri', 'hack akun', 'nipu', 'penipuan', 'riba', 'pinjol ilegal'
    ];
    return kataTerlarang.some(kata => q.includes(kata));
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

document.addEventListener('DOMContentLoaded', () => {
    jalankanAnimasiSejarahEntering();
    updateJamWIB();

    const savedLang = localStorage.getItem('luqman_site_lang');
    const selectEl = document.getElementById('site-lang-select');
    if (savedLang && KAMUS_TERJEMAHAN_WEB[savedLang]) {
        if (selectEl) selectEl.value = savedLang;
        ubahBahasaWebsite(savedLang);
    }
});
