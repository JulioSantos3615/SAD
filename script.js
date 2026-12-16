// Nucleus — Lógica da Plataforma Web (Diretório de Espaços + Tema Claro/Escuro + Sync Cloud Firestore)

const MAX_VALID_PRICE = 9000;
const INITIAL_VISIBLE_SPACES = 6;

let showAllSpaces = false;
let dynamicSpacesData = typeof EMPRESAS_DATA !== 'undefined' ? EMPRESAS_DATA : [];
let spacesDataSource = 'local';

// --- Helpers de Parsing & Regra 8,88 ---
function parseNumericValue(val) {
    if (val === null || val === undefined) return 9999;
    if (typeof val === 'number') return val;
    const cleaned = String(val)
        .replace(/€/g, '')
        .replace(',', '.')
        .replace(/\/mês/gi, '')
        .replace(/\/hora/gi, '')
        .trim();
    const num = parseFloat(cleaned);
    return Number.isNaN(num) ? 9999 : num;
}

function isSpecial888(num) {
    return Math.abs(num - 8.88) < 0.05;
}

function isAvailablePrice(num) {
    return num > 0 && num < MAX_VALID_PRICE;
}

function isTruthyFlag(val) {
    const s = String(val ?? '0').trim().toLowerCase();
    return s === '1' || s === 'sim' || s === 'true';
}

function getTipologiaBadgeColor(tipologia) {
    if (!tipologia) return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
    if (tipologia.includes('Incubadora')) return 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300';
    if (tipologia.includes('Parque')) return 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300';
    if (tipologia.includes('Centros')) return 'bg-blue-100 dark:bg-blue-900/40 text-brand-blue';
    return 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300';
}

// --- Theme Toggle ---
function applyThemeUI(isDark) {
    const htmlEl = document.documentElement;
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    htmlEl.classList.toggle('dark', isDark);
    if (themeIcon) {
        themeIcon.className = isDark
            ? 'fa-solid fa-sun text-sm text-amber-400'
            : 'fa-solid fa-moon text-sm';
    }
    if (themeText) {
        themeText.textContent = isDark ? 'Claro' : 'Escuro';
    }
}

function toggleDarkMode() {
    const nextIsDark = !document.documentElement.classList.contains('dark');
    applyThemeUI(nextIsDark);
    localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
}

if (
    localStorage.getItem('theme') === 'dark' ||
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
) {
    applyThemeUI(true);
}

// --- Mobile Menu Toggle ---
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// --- Diretório de Espaços ---
function getFilteredSpaces() {
    const searchVal = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
    const regionVal = document.getElementById('regionFilter')?.value || 'all';
    const typeVal = document.getElementById('typeFilter')?.value || 'all';

    return dynamicSpacesData.filter(item => {
        const name = (item['EMPRESA'] || '').toLowerCase();
        const dir = (item['DIRECCAO'] || '').toLowerCase();
        const loc = item['Localização'] || '';
        const tip = item['TIPOLOGIA'] || '';

        const matchesSearch =
            !searchVal ||
            name.includes(searchVal) ||
            dir.includes(searchVal) ||
            loc.toLowerCase().includes(searchVal) ||
            tip.toLowerCase().includes(searchVal);
        const matchesRegion = regionVal === 'all' || loc === regionVal;
        const matchesType = typeVal === 'all' || tip === typeVal;

        return matchesSearch && matchesRegion && matchesType;
    });
}

function renderSpacesDirectory() {
    const grid = document.getElementById('spacesGrid');
    const countLabel = document.getElementById('spacesCountLabel');
    const toggleBtn = document.getElementById('toggleShowAllSpacesBtn');
    if (!grid) return;

    const filtered = getFilteredSpaces();
    const totalAll = dynamicSpacesData.length;
    const heroCount = document.getElementById('heroSpacesCount');
    if (heroCount) {
        heroCount.textContent = `${totalAll} Espaços Mapeados`;
    }

    const limit = showAllSpaces ? filtered.length : INITIAL_VISIBLE_SPACES;
    const toRender = filtered.slice(0, limit);

    if (countLabel) {
        const sourceTag = spacesDataSource === 'firebase' ? ' • Sincronizado em tempo real (Firebase)' : '';
        countLabel.textContent = `A apresentar ${toRender.length} de ${filtered.length} espaços filtrados (total na base de dados: ${totalAll})${sourceTag}.`;
    }

    if (toggleBtn) {
        if (filtered.length <= INITIAL_VISIBLE_SPACES) {
            toggleBtn.classList.add('hidden');
        } else {
            toggleBtn.classList.remove('hidden');
            toggleBtn.textContent = showAllSpaces
                ? 'Mostrar menos espaços'
                : `Ver todos os ${filtered.length} espaços`;
        }
    }

    if (toRender.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-12 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <p class="text-sm text-slate-500">Nenhum espaço encontrado com os filtros aplicados.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = toRender.map(item => {
        const empresa = item['EMPRESA'] || 'Espaço sem nome';
        const localizacao = item['Localização'] || 'Grande Porto';
        const tipologia = item['TIPOLOGIA'] || 'Espaço Empresarial';
        const direccao = item['DIRECCAO'] || '';
        const coworkPrice = parseNumericValue(item['Cowork']);
        const privadoPrice = parseNumericValue(item['Privado']);
        const meetingPrice = parseNumericValue(item['SALA DE REUNIOES']);
        const estNivel = parseInt(item['ESTACIONAMENTO'], 10) || 1;
        const transNivel = parseInt(item['TRANSPORTES'], 10) || 1;
        const wifiNivel = parseInt(item['WiFi'], 10) || 1;
        const lazerNivel = parseInt(item['AREA DE LAZER'], 10) || 1;
        const acNivel = parseInt(item['AC'], 10) || 1;

        const badgePrice = isSpecial888(coworkPrice) || isSpecial888(privadoPrice)
            ? '<span class="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold"><i class="fa-solid fa-award mr-1"></i>Por candidatura</span>'
            : isAvailablePrice(coworkPrice)
                ? `<span class="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">Cowork ${coworkPrice.toFixed(0)} €/mês</span>`
                : isAvailablePrice(privadoPrice)
                    ? `<span class="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">Privado ${privadoPrice.toFixed(0)} €/mês</span>`
                    : `<span class="text-xs font-mono text-slate-500">${item['Modelo de Preço'] || 'Sob consulta'}</span>`;

        const tags = [];
        if (isTruthyFlag(item['RECEPCIONISTA'])) tags.push('Recepção');
        tags.push(`Wi-Fi ${wifiNivel}/9`);
        tags.push(`Lazer ${lazerNivel}/9`);
        tags.push(`AC ${acNivel}/9`);
        if (isSpecial888(meetingPrice)) tags.push('Sala Reuniões Incluída');
        tags.push(`Estac. ${estNivel}/4`);
        tags.push(`Transp. ${transNivel}/4`);

        return `
            <div class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:border-brand-blue/50 transition-all flex flex-col">
                <div class="p-6 flex-1">
                    <div class="flex items-start justify-between gap-2 mb-4">
                        <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${getTipologiaBadgeColor(tipologia)}">${localizacao}</span>
                        ${badgePrice}
                    </div>
                    <h4 class="text-xl font-bold font-serif-title mb-1.5 text-slate-900 dark:text-white">${empresa}</h4>
                    <p class="text-xs font-medium text-brand-blue mb-3">${tipologia}</p>
                    <p class="text-xs text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                        <i class="fa-solid fa-location-dot mr-1 text-slate-400"></i>${direccao}
                    </p>
                    <div class="flex flex-wrap gap-1.5">
                        ${tags.map(t => `<span class="text-[11px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">${t}</span>`).join('')}
                    </div>
                </div>
                <div class="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                    <span class="text-slate-500">${item['Modelo de Preço'] || 'Mensalidade'}</span>
                    <a href="nucleus.html" target="_blank" rel="noopener" class="text-brand-blue hover:underline font-semibold">Testar no Simulador &rarr;</a>
                </div>
            </div>
        `;
    }).join('');
}

function filterSpaces() {
    showAllSpaces = false;
    renderSpacesDirectory();
}

function toggleShowAllSpaces() {
    showAllSpaces = !showAllSpaces;
    renderSpacesDirectory();
}

// --- Sincronização em tempo real com Cloud Firestore ---
function normalizeFirestoreSpace(id, raw) {
    return {
        id,
        'EMPRESA': raw['EMPRESA'] ?? raw.empresa ?? 'Espaço sem nome',
        'DIRECCAO': raw['DIRECCAO'] ?? raw.direccao ?? '',
        'Localização': raw['Localização'] ?? raw.localizacao ?? 'Grande Porto',
        'TIPOLOGIA': raw['TIPOLOGIA'] ?? raw.tipologia ?? 'Espaço Empresarial',
        'Cowork': raw['Cowork'] ?? raw.precoCowork ?? null,
        'Mesa individual': raw['Mesa individual'] ?? raw.precoMesaIndividual ?? null,
        'Privado': raw['Privado'] ?? raw.precoPrivado ?? null,
        'Escritório Virtual': raw['Escritório Virtual'] ?? raw.precoEscritorioVirtual ?? null,
        'SALA DE REUNIOES': raw['SALA DE REUNIOES'] ?? raw.precoSalaReunioes ?? null,
        'Modelo de Preço': raw['Modelo de Preço'] ?? raw.modeloPreco ?? 'Mensalidade',
        'RECEPCIONISTA': raw['RECEPCIONISTA'] ?? (raw.temRecepcionista ? '1' : '0'),
        'WiFi': raw['WiFi'] ?? raw.nivelWiFi ?? (raw.temWiFi ? 7 : 1),
        'AC': raw['AC'] ?? raw.nivelAc ?? (raw.temAc ? 7 : 1),
        'AREA DE LAZER': raw['AREA DE LAZER'] ?? raw.nivelAreaLazer ?? (raw.temAreaLazer ? 6 : 1),
        'ESTACIONAMENTO': raw['ESTACIONAMENTO'] ?? raw.nivelEstacionamento ?? 1,
        'TRANSPORTES': raw['TRANSPORTES'] ?? raw.nivelTransportes ?? 1,
        'CANTINA/REST': raw['CANTINA/REST'] ?? raw.nivelCantina ?? 1
    };
}

function initFirestoreSpaces() {
    if (typeof firebase === 'undefined' || !firebase.firestore) {
        return;
    }

    try {
        const firebaseConfig = {
            apiKey: 'AIzaSyCvbzIkvpXBjSgXgf8MLPi48ePD2dyn_S8',
            authDomain: 'projeto-cm-f517c.firebaseapp.com',
            projectId: 'projeto-cm-f517c',
            storageBucket: 'projeto-cm-f517c.firebasestorage.app',
            messagingSenderId: '712094680171',
            appId: '1:712094680171:web:c2f669888130b5fc891d2e'
        };

        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }

        const db = firebase.firestore();
        db.collection('espacos').onSnapshot(
            snapshot => {
                if (!snapshot.empty) {
                    const docs = snapshot.docs.map(doc => normalizeFirestoreSpace(doc.id, doc.data()));
                    docs.sort((a, b) => String(a['EMPRESA'] || '').localeCompare(String(b['EMPRESA'] || ''), 'pt'));
                    dynamicSpacesData = docs;
                    spacesDataSource = 'firebase';
                    renderSpacesDirectory();
                }
            },
            err => {
                console.warn('Aviso Firestore (a usar dados locais de fallback):', err);
            }
        );
    } catch (err) {
        console.warn('Falha ao inicializar Firebase no diretório:', err);
    }
}

// --- Inicialização ---
window.onload = function () {
    renderSpacesDirectory();
    initFirestoreSpaces();
};
