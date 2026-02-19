class AppNav extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
        this.setupEventListeners();
    }

    render() {
        const currentLang = document.documentElement.lang || 'en';
        const isRTL = document.documentElement.dir === 'rtl';
        
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    position: fixed;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    z-index: 50;
                }
                
                nav {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(12px);
                    border-top: 1px solid #e2e8f0;
                    padding-bottom: env(safe-area-inset-bottom, 0px);
                    box-shadow: 0 -4px 6px -1px rgba(0, 0, 0, 0.05);
                }
                
                .nav-container {
                    display: flex;
                    justify-content: space-around;
                    align-items: center;
                    height: 64px;
                    max-width: 600px;
                    margin: 0 auto;
                }
                
                button {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 4px;
                    padding: 8px 16px;
                    border: none;
                    background: transparent;
                    cursor: pointer;
                    transition: all 0.2s;
                    border-radius: 12px;
                    color: #64748b;
                    font-family: inherit;
                }
                
                button.active {
                    color: #0d9488;
                    background: #f0fdfa;
                }
                
                button:active {
                    transform: scale(0.95);
                }
                
                .icon {
                    width: 24px;
                    height: 24px;
                }
                
                .label {
                    font-size: 11px;
                    font-weight: 500;
                }
                
                @media (prefers-color-scheme: dark) {
                    nav {
                        background: rgba(15, 23, 42, 0.95);
                        border-color: #334155;
                    }
                    
                    button {
                        color: #94a3b8;
                    }
                    
                    button.active {
                        color: #14b8a6;
                        background: rgba(20, 184, 166, 0.1);
                    }
                }
            </style>
            
            <nav>
                <div class="nav-container">
                    <button class="active" data-view="home" data-i18n="nav.home">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                            <polyline points="9 22 9 12 15 12 15 22"></polyline>
                        </svg>
                        <span class="label">Home</span>
                    </button>
                    
                    <button data-view="resources" data-i18n="nav.resources">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                            <line x1="12" y1="22.08" x2="12" y2="12"></line>
                        </svg>
                        <span class="label">Resources</span>
                    </button>
                    
                    <button data-view="mental" data-i18n="nav.safety">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        </svg>
                        <span class="label">Safety</span>
                    </button>
                    
                    <button data-view="guides" data-i18n="nav.guides">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                        <span class="label">Guides</span>
                    </button>
                </div>
            </nav>
        `;
    }

    setupEventListeners() {
        const buttons = this.shadowRoot.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = btn.dataset.view;
                
                // Update active state
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Navigate
                if (window.showView) {
                    window.showView(view);
                }
            });
        });
    }
}

customElements.define('app-nav', AppNav);