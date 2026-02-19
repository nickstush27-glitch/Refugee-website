// MsaadaConnect - Main Application Logic
// Refugee Support App for Kenya

// Translations Database
const translations = {
    en: {
        'app.name': 'MsaadaConnect',
        'app.tagline': 'Safe Help in Kenya',
        'emergency.title': 'Emergency Help',
        'emergency.subtitle': '24/7 Free Support',
        'emergency.call': 'Call Now',
        'home.quickhelp': 'Immediate Help',
        'home.nearby': 'Nearby Help',
        'home.guides': 'Step-by-Step Guides',
        'category.shelter': 'Shelter',
        'category.shelter.desc': 'Safe places to stay',
        'category.food': 'Food & Water',
        'category.food.desc': 'Meals & supplies',
        'category.medical': 'Healthcare',
        'category.medical.desc': 'Medical aid',
        'category.legal': 'Legal Aid',
        'category.legal.desc': 'Papers & rights',
        'mental.badge': 'Confidential',
        'mental.title': 'Feeling Overwhelmed?',
        'mental.desc': 'Free, private support available now. No registration needed.',
        'mental.cta': 'Get Support',
        'mental.header': 'Mental Health Support',
        'mental.crisis': 'Crisis Support',
        'mental.crisis.desc': 'If you are in immediate danger or having thoughts of harming yourself:',
        'mental.call': 'Call Emergency Counselor',
        'mental.free': 'Free, confidential, 24/7',
        'guide.registration': 'Register with UNHCR',
        'guide.registration.desc': 'Protection and assistance',
        'guide.documents': 'Get Your Documents',
        'guide.documents.desc': 'ID and refugee status',
        'action.update': 'Update',
        'exercise.breathing': 'Breathing Exercise',
        'exercise.breathing.desc': 'Calm down in 2 minutes',
        'exercise.grounding': '5-4-3-2-1 Grounding',
        'exercise.grounding.desc': 'Return to the present',
        'nav.home': 'Home',
        'nav.resources': 'Resources',
        'nav.guides': 'Guides',
        'nav.safety': 'Safety',
        'offline.message': 'You are offline. Saved information is still available.',
        'safety.title': 'Privacy Mode',
        'safety.desc': 'Quickly hide this app',
        'language.title': 'Choose Language',
        'language.english': 'English',
        'language.swahili': 'Swahili',
        'language.french': 'French',
        'language.arabic': 'Arabic',
        'language.somali': 'Somali'
    },
    sw: {
        'app.name': 'MsaadaConnect',
        'app.tagline': 'Msaada Salama Kenya',
        'emergency.title': 'Msaada wa Dharura',
        'emergency.subtitle': 'Msaada Bila Malipo 24/7',
        'emergency.call': 'Piga Sasa',
        'home.quickhelp': 'Msaada wa Haraka',
        'home.nearby': 'Msaada Karibu',
        'home.guides': 'Maelekezo Hatua kwa Hatua',
        'category.shelter': 'Makazi',
        'category.shelter.desc': 'Mahali salama pa kukaa',
        'category.food': 'Chakula & Maji',
        'category.food.desc': 'Mlo na vifaa',
        'category.medical': 'Huduma za Afya',
        'category.medical.desc': 'Msaada wa matibabu',
        'category.legal': 'Msaada wa Kisheria',
        'category.legal.desc': 'Karatasi na haki',
        'mental.badge': 'Siri',
        'mental.title': 'Unahisi Umevunjika Moyo?',
        'mental.desc': 'Msaada wa bila malipo upo sasa. Usajili hauhitajiki.',
        'mental.cta': 'Pata Msaada',
        'mental.header': 'Msaada wa Akili',
        'mental.crisis': 'Msaada wa Dharura',
        'mental.crisis.desc': 'Ikiwa katika hatari au mawazo ya kujidhuru:',
        'mental.call': 'Piga Mshauri wa Dharura',
        'mental.free': 'Bila malipo, siri, 24/7',
        'guide.registration': 'Jisajili na UNHCR',
        'guide.registration.desc': 'Ulinzi na msaada',
        'guide.documents': 'Pata Nyaraka Zako',
        'guide.documents.desc': 'Kitambulisho na hali ya mkimbizi',
        'action.update': 'Sasisha',
        'exercise.breathing': 'Zoezi la Kupumua',
        'exercise.breathing.desc': 'Tulia katika dakika 2',
        'exercise.grounding': '5-4-3-2-1 Kujistabilisha',
        'exercise.grounding.desc': 'Rudi kwenye sasa',
        'nav.home': 'Nyumbani',
        'nav.resources': 'Rasilimali',
        'nav.guides': 'Maelekezo',
        'nav.safety': 'Usalama',
        'offline.message': 'Uko nje ya mtandao. Taarifa zilizohifadhiwa bado zinapatikana.',
        'safety.title': 'Hali ya Faragha',
        'safety.desc': 'Ficha programu hii haraka',
        'language.title': 'Chagua Lugha',
        'language.english': 'Kiingereza',
        'language.swahili': 'Kiswahili',
        'language.french': 'Kifaransa',
        'language.arabic': 'Kiarabu',
        'language.somali': 'Kisomali'
    },
    fr: {
        'app.name': 'MsaadaConnect',
        'app.tagline': 'Aide Sûre au Kenya',
        'emergency.title': 'Aide d\'Urgence',
        'emergency.subtitle': 'Support Gratuit 24/7',
        'emergency.call': 'Appeler',
        'home.quickhelp': 'Aide Immédiate',
        'home.nearby': 'Aide Proche',
        'home.guides': 'Guides Étape par Étape',
        'category.shelter': 'Abris',
        'category.shelter.desc': 'Lieux sûrs',
        'category.food': 'Nourriture & Eau',
        'category.food.desc': 'Repas & fournitures',
        'category.medical': 'Santé',
        'category.medical.desc': 'Aide médicale',
        'category.legal': 'Aide Juridique',
        'category.legal.desc': 'Papiers & droits',
        'mental.badge': 'Confidentiel',
        'mental.title': 'Vous Vous Sentez Dépassé?',
        'mental.desc': 'Soutien gratuit disponible. Pas d\'inscription.',
        'mental.cta': 'Obtenir de l\'Aide',
        'mental.header': 'Soutien Psychologique',
        'mental.crisis': 'Soutien de Crise',
        'mental.crisis.desc': 'Si vous êtes en danger ou avez des pensées suicidaires:',
        'mental.call': 'Appeler un Conseiller',
        'mental.free': 'Gratuit, confidentiel, 24/7',
        'guide.registration': 'S\'inscrire au HCR',
        'guide.registration.desc': 'Protection et assistance',
        'guide.documents': 'Obtenir Documents',
        'guide.documents.desc': 'ID et statut de réfugié',
        'action.update': 'Mettre à Jour',
        'exercise.breathing': 'Exercice de Respiration',
        'exercise.breathing.desc': 'Calme en 2 minutes',
        'exercise.grounding': 'Technique 5-4-3-2-1',
        'exercise.grounding.desc': 'Retour au présent',
        'nav.home': 'Accueil',
        'nav.resources': 'Ressources',
        'nav.guides': 'Guides',
        'nav.safety': 'Sécurité',
        'offline.message': 'Vous êtes hors ligne. Les informations sauvegardées sont disponibles.',
        'safety.title': 'Mode Privé',
        'safety.desc': 'Cacher rapidement cette application',
        'language.title': 'Choisir la Langue',
        'language.english': 'Anglais',
        'language.swahili': 'Swahili',
        'language.french': 'Français',
        'language.arabic': 'Arabe',
        'language.somali': 'Somali'
    },
    ar: {
        'app.name': 'مساعدةكونكت',
        'app.tagline': 'مساعدة آمنة في كينيا',
        'emergency.title': 'مساعدة طوارئ',
        'emergency.subtitle': 'دعم مجاني 24/7',
        'emergency.call': 'اتصل الآن',
        'home.quickhelp': 'مساعدة فورية',
        'home.nearby': 'مساعدة قريبة',
        'home.guides': 'دليل خطوة بخطوة',
        'category.shelter': 'مأوى',
        'category.shelter.desc': 'أماكن آمنة للإقامة',
        'category.food': 'طعام وماء',
        'category.food.desc': 'وجبات ومستلزمات',
        'category.medical': 'رعاية صحية',
        'category.medical.desc': 'مساعدة طبية',
        'category.legal': 'مساعدة قانونية',
        'category.legal.desc': 'أوراق وحقوق',
        'mental.badge': 'سرية',
        'mental.title': 'هل تشعر بالإرهاق؟',
        'mental.desc': 'دعم مجاني متاح الآن. لا يوجد تسجيل مطلوب.',
        'mental.cta': 'احصل على الدعم',
        'mental.header': 'الدعم النفسي',
        'mental.crisis': 'دعم الأزمات',
        'mental.crisis.desc': 'إذا كنت في خطر أو تفكر في إيذاء نفسك:',
        'mental.call': 'اتصل بمستشار الطوارئ',
        'mental.free': 'مجاني، سرية، 24/7',
        'guide.registration': 'التسجيل مع المفوضية',
        'guide.registration.desc': 'الحماية والمساعدة',
        'guide.documents': 'احصل على مستنداتك',
        'guide.documents.desc': 'الهوية وحالة اللاجئ',
        'action.update': 'تحديث',
        'exercise.breathing': 'تمرين التنفس',
        'exercise.breathing.desc': 'هدوء في دقيقتين',
        'exercise.grounding': 'تقنية 5-4-3-2-1',
        'exercise.grounding.desc': 'العودة إلى الحاضر',
        'nav.home': 'الرئيسية',
        'nav.resources': 'موارد',
        'nav.guides': 'أدلة',
        'nav.safety': 'أمان',
        'offline.message': 'أنت غير متصل. المعلومات المحفوظة متاحة.',
        'safety.title': 'وضع الخصوصية',
        'safety.desc': 'إخفاء هذا التطبيق بسرعة',
        'language.title': 'اختر اللغة',
        'language.english': 'الإنجليزية',
        'language.swahili': 'السواحلية',
        'language.french': 'الفرنسية',
        'language.arabic': 'العربية',
        'language.somali': 'الصومالية'
    },
    so: {
        'app.name': 'MsaadaConnect',
        'app.tagline': 'Caawimaad Amaan ah Kenya',
        'emergency.title': 'Caawimaad Degdeg ah',
        'emergency.subtitle': 'Taageero Bilaash 24/7',
        'emergency.call': 'Wac Hadda',
        'home.quickhelp': 'Caawimaad Degdeg ah',
        'home.nearby': 'Caawimaad Dhow',
        'home.guides': 'Hagayaasha Tallaabo-tallaabo',
        'category.shelter': 'Hoy',
        'category.shelter.desc': 'Meelaha ammaanka ah',
        'category.food': 'Cunto & Biyo',
        'category.food.desc': 'Cunto & saadka',
        'category.medical': 'Caafimaad',
        'category.medical.desc': 'Caawimaad caafimaad',
        'category.legal': 'Caawimaad Sharciyeed',
        'category.legal.desc': 'Warqadaha & xuquuqda',
        'mental.badge': 'Qarsoodi',
        'mental.title': 'Ma Dareentaa Xanaaq?',
        'mental.desc': 'Taageero bilaash ah oo diiran hadda. Diwaangelin looma baahna.',
        'mental.cta': 'Hel Taageero',
        'mental.header': 'Taageero Maskaxda',
        'mental.crisis': 'Taageero Degdeg ah',
        'mental.crisis.desc': 'Haddii aad khatar ku jirto ama fikrado is-dhaawaca:',
        'mental.call': 'Wac La-taliyaha Degdegga ah',
        'mental.free': 'Bilaash, qarsoodi, 24/7',
        'guide.registration': 'Is-diiwaangeli UNHCR',
        'guide.registration.desc': 'Ilaalinta iyo caawimaada',
        'guide.documents': 'Hel Warqadahaaga',
        'guide.documents.desc': 'Aqoonsiga iyo xaaladda qaxootiga',
        'action.update': 'Cusbooneysii',
        'exercise.breathing': 'Jirka Neefsashada',
        'exercise.breathing.desc': 'Dagal 2 daqiiqo',
        'exercise.grounding': '5-4-3-2-1 Dhisidda',
        'exercise.grounding.desc': 'Ku laabo hadda',
        'nav.home': 'Guriga',
        'nav.resources': 'Khayraadka',
        'nav.guides': 'Hagayaasha',
        'nav.safety': 'Amaanka',
        'offline.message': 'Waxaad tahay offline. Xogta kaydsan weli waa la heli karaa.',
        'safety.title': 'Habka Qarsoodiga',
        'safety.desc': 'Soo qari app-kan si dhakhso leh',
        'language.title': 'Dooro Luqadda',
        'language.english': 'Ingiriisi',
        'language.swahili': 'Swahili',
        'language.french': 'Faransiis',
        'language.arabic': 'Carabi',
        'language.somali': 'Soomaali'
    }
};

// App State
const AppState = {
    currentLanguage: localStorage.getItem('app-lang') || 'en',
    isOffline: !navigator.onLine,
    safetyMode: false,
    currentLocation: null,
    savedResources: JSON.parse(localStorage.getItem('saved-resources') || '[]'),
    userData: {
        registrationStatus: localStorage.getItem('reg-status') || 'unregistered',
        preferredLocation: localStorage.getItem('pref-location') || 'nairobi'
    }
};

// Sample Resource Data (In production, this would come from an API or local DB)
const resourcesDB = [
    {
        id: 1,
        category: 'shelter',
        name: 'Kakuma Refugee Camp',
        nameSw: 'Kambi ya Wakimbizi Kakuma',
        nameFr: 'Camp de Réfugiés de Kakuma',
        location: { lat: 3.7167, lng: 34.8500 },
        address: 'Turkana County, Northwest Kenya',
        phone: '+254 20 422 2000',
        hours: '24/7',
        services: ['Emergency Shelter', 'Family Reunification', 'Women\'s Safe Space'],
        distance: '450km',
        verified: true,
        emergency: false
    },
    {
        id: 2,
        category: 'shelter',
        name: 'Dadaab Refugee Complex',
        nameSw: 'Kambi ya Wakimbizi Dadaab',
        nameFr: 'Complexe de Réfugiés de Dadaab',
        location: { lat: 0.0000, lng: 40.3000 },
        address: 'Garissa County, Northeast Kenya',
        phone: '+254 20 422 2000',
        hours: '24/7',
        services: ['Tents', 'Food Rations', 'Medical Clinic'],
        distance: '500km',
        verified: true,
        emergency: false
    },
    {
        id: 3,
        category: 'medical',
        name: 'IRC Health Center Nairobi',
        nameSw: 'Kituo cha Afya cha IRC Nairobi',
        nameFr: 'Centre de Santé IRC Nairobi',
        location: { lat: -1.2921, lng: 36.8219 },
        address: 'Eastleigh, Nairobi',
        phone: '+254 20 505 3000',
        hours: '8:00 AM - 5:00 PM',
        services: ['Primary Care', 'Mental Health', 'Vaccinations'],
        distance: '2km',
        verified: true,
        emergency: true
    },
    {
        id: 4,
        category: 'legal',
        name: 'Refugee Consortium of Kenya',
        nameSw: 'Muungano wa Wakimbizi wa Kenya',
        nameFr: 'Consortium des Réfugiés du Kenya',
        location: { lat: -1.2921, lng: 36.8219 },
        address: 'Nairobi CBD',
        phone: '+254 20 271 3360',
        hours: '9:00 AM - 4:00 PM',
        services: ['Legal Representation', 'Documentation', 'Rights Education'],
        distance: '5km',
        verified: true,
        emergency: false
    },
    {
        id: 5,
        category: 'food',
        name: 'World Food Programme Distribution',
        nameSw: 'Usambazaji wa Chakula wa WFP',
        nameFr: 'Distribution du Programme Alimentaire Mondial',
        location: { lat: -1.2921, lng: 36.8219 },
        address: 'Various locations in Nairobi',
        phone: '+254 20 762 2111',
        hours: 'Mon-Fri 8:00-16:00',
        services: ['Food Vouchers', 'Cash Assistance', 'Nutrition Support'],
        distance: '3km',
        verified: true,
        emergency: false
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    loadNearbyResources();
    checkConnectivity();
    
    // Set initial language
    setLanguage(AppState.currentLanguage);
});

function initializeApp() {
    // Register service worker for offline capability (if supported)
    if ('serviceWorker' in navigator) {
        // In a real app, we would register a service worker here
        console.log('Service Worker support available');
    }
    
    // Request geolocation if permitted
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                AppState.currentLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                loadNearbyResources();
            },
            (error) => {
                console.log('Geolocation denied or error:', error);
                // Use default location (Nairobi)
                AppState.currentLocation = { lat: -1.2921, lng: 36.8219 };
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
        );
    }
}

function setupEventListeners() {
    // Online/Offline detection
    window.addEventListener('online', () => {
        AppState.isOffline = false;
        document.body.classList.remove('offline-mode');
        updateOfflineUI();
    });
    
    window.addEventListener('offline', () => {
        AppState.isOffline = true;
        document.body.classList.add('offline-mode');
        updateOfflineUI();
    });
    
    // Handle back button on mobile
    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.view) {
            showView(e.state.view, false);
        } else {
            showView('home', false);
        }
    });
}

function checkConnectivity() {
    if (!navigator.onLine) {
        AppState.isOffline = true;
        document.body.classList.add('offline-mode');
    }
    updateOfflineUI();
}

function updateOfflineUI() {
    const indicator = document.querySelector('offline-indicator');
    if (indicator) {
        indicator.style.display = AppState.isOffline ? 'block' : 'none';
    }
}

// Navigation Functions
function showView(viewName, pushState = true) {
    // Hide all views
    document.querySelectorAll('.view-section').forEach(el => {
        el.classList.add('hidden');
    });
    
    // Show target view
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
        targetView.classList.remove('hidden');
        targetView.scrollTop = 0;
    }
    
    // Update navigation state
    if (pushState) {
        history.pushState({ view: viewName }, '', `#${viewName}`);
    }
    
    // Update active nav item
    document.querySelectorAll('app-nav nav button').forEach(btn => {
        btn.classList.remove('text-primary-600', 'bg-primary-50');
        btn.classList.add('text-slate-500');
        if (btn.dataset.view === viewName) {
            btn.classList.add('text-primary-600', 'bg-primary-50');
            btn.classList.remove('text-slate-500');
        }
    });
}

// Language Functions
function setLanguage(lang) {
    AppState.currentLanguage = lang;
    localStorage.setItem('app-lang', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // RTL support for Arabic
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }
    
    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        } else if (translations['en'][key]) {
            el.textContent = translations['en'][key];
        }
    });
    
    // Refresh resources to show translated names
    loadNearbyResources();
}

function toggleLanguageModal() {
    const modal = document.querySelector('language-selector');
    if (modal) {
        modal.toggle();
    }
}

// Safety/Privacy Mode
function toggleSafetyMode() {
    AppState.safetyMode = !AppState.safetyMode;
    
    if (AppState.safetyMode) {
        document.body.classList.add('privacy-mode-active');
        // In a real app, this might switch to a decoy interface (calculator app look)
        alert('Privacy Mode: Tap the eye icon again to restore');
    } else {
        document.body.classList.remove('privacy-mode-active');
    }
}

// Resource Loading
function loadNearbyResources() {
    const container = document.getElementById('nearby-resources');
    if (!container) return;
    
    // Simulate loading
    container.innerHTML = '<div class="skeleton h-20 rounded-xl"></div>';
    
    setTimeout(() => {
        // Get 3 closest resources
        const nearby = resourcesDB.slice(0, 3);
        
        container.innerHTML = nearby.map(resource => `
            <resource-card 
                name="${getLocalizedResourceName(resource)}"
                category="${resource.category}"
                distance="${resource.distance}"
                phone="${resource.phone}"
                verified="${resource.verified}"
                emergency="${resource.emergency}">
            </resource-card>
        `).join('');
        
        // Re-initialize feather icons for new content
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    }, 800);
}

function getLocalizedResourceName(resource) {
    const lang = AppState.currentLanguage;
    if (lang === 'sw' && resource.nameSw) return resource.nameSw;
    if (lang === 'fr' && resource.nameFr) return resource.nameFr;
    return resource.name;
}

function refreshLocation() {
    const btn = document.querySelector('[onclick="refreshLocation()"]');
    if (btn) {
        btn.classList.add('animate-spin');
        setTimeout(() => btn.classList.remove('animate-spin'), 1000);
    }
    loadNearbyResources();
}

// Mental Health Exercises
function startGrounding() {
    const steps = [
        "Look around and name 5 things you can SEE",
        "Name 4 things you can TOUCH or FEEL",
        "Name 3 things you can HEAR",
        "Name 2 things you can SMELL",
        "Name 1 thing you can TASTE"
    ];
    
    let currentStep = 0;
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-6 max-w-sm w-full text-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 breathing-circle">
                <i data-feather="wind" class="w-8 h-8 text-primary-600"></i>
            </div>
            <h3 class="font-bold text-lg mb-2">Grounding Exercise</h3>
            <p id="grounding-step" class="text-slate-600 mb-6 text-lg">${steps[0]}</p>
            <div class="flex gap-2">
                <button onclick="this.closest('.fixed').remove()" class="flex-1 py-2 rounded-lg border border-slate-300 text-slate-600">Stop</button>
                <button id="next-step" class="flex-1 py-2 rounded-lg bg-primary-600 text-white font-semibold">Next</button>
            </div>
            <div class="mt-4 h-1 bg-slate-200 rounded-full overflow-hidden">
                <div id="progress-bar" class="h-full bg-primary-600 transition-all duration-500" style="width: 20%"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    feather.replace();
    
    document.getElementById('next-step').addEventListener('click', function() {
        currentStep++;
        if (currentStep < steps.length) {
            document.getElementById('grounding-step').textContent = steps[currentStep];
            document.getElementById('progress-bar').style.width = `${((currentStep + 1) / steps.length) * 100}%`;
        } else {
            modal.innerHTML = `
                <div class="bg-white rounded-2xl p-6 max-w-sm w-full text-center">
                    <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i data-feather="check" class="w-8 h-8 text-green-600"></i>
                    </div>
                    <h3 class="font-bold text-lg mb-2">Well Done</h3>
                    <p class="text-slate-600 mb-4">You are safe in the present moment.</p>
                    <button onclick="this.closest('.fixed').remove()" class="w-full py-2 rounded-lg bg-primary-600 text-white font-semibold">Close</button>
                </div>
            `;
            feather.replace();
        }
    });
}

function showGroundingExercise() {
    startGrounding(); // Alias for now
}

// Emergency Functions
function triggerEmergency() {
    if (confirm('Call Emergency Services? This will dial 999')) {
        window.location.href = 'tel:999';
    }
}

// Data Persistence for Offline
function saveResourceOffline(resourceId) {
    const resource = resourcesDB.find(r => r.id === resourceId);
    if (resource) {
        AppState.savedResources.push(resource);
        localStorage.setItem('saved-resources', JSON.stringify(AppState.savedResources));
    }
}

// Export functions for global access
window.showView = showView;
window.setLanguage = setLanguage;
window.toggleLanguageModal = toggleLanguageModal;
window.toggleSafetyMode = toggleSafetyMode;
window.refreshLocation = refreshLocation;
window.startGrounding = startGrounding;
window.showGroundingExercise = showGroundingExercise;
window.triggerEmergency = triggerEmergency;