class EmergencySOS extends HTMLElement {
    constructor() {
        super();
        this._onClick = null;
        this._onMouseEnter = null;
        this._onMouseLeave = null;
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
        this.setupEventListeners();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    position: fixed;
                    bottom: 80px;
                    right: 16px;
                    z-index: 40;
                }
                
                @media (min-width: 768px) {
                    :host {
                        bottom: 100px;
                        right: 32px;
                    }
                }
                
                .sos-button {
                    width: 56px;
                    height: 56px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #f43f5e 0%, #e11d48 100%);
                    border: none;
                    color: white;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 4px 15px rgba(225, 29, 72, 0.4);
                    transition: all 0.3s ease;
                    position: relative;
                }
                
                .sos-button:hover {
                    transform: scale(1.1);
                    box-shadow: 0 6px 20px rgba(225, 29, 72, 0.5);
                }
                
                .sos-button:active {
                    transform: scale(0.95);
                }
                
                .sos-button.pulsing::before {
                    content: '';
                    position: absolute;
                    inset: -4px;
                    border-radius: 50%;
                    border: 2px solid #f43f5e;
                    animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
                }
                
                @keyframes pulse-ring {
                    0% {
                        transform: scale(0.8);
                        opacity: 0.8;
                    }
                    100% {
                        transform: scale(1.4);
                        opacity: 0;
                    }
                }
                
                .tooltip {
                    position: absolute;
                    bottom: 70px;
                    right: 0;
                    background: #1e293b;
                    color: white;
                    padding: 8px 12px;
                    border-radius: 8px;
                    font-size: 12px;
                    font-weight: 500;
                    white-space: nowrap;
                    opacity: 0;
                    transform: translateY(10px);
                    transition: all 0.3s;
                    pointer-events: none;
                }
                
                .tooltip.show {
                    opacity: 1;
                    transform: translateY(0);
                }
                
                .tooltip::after {
                    content: '';
                    position: absolute;
                    bottom: -4px;
                    right: 20px;
                    width: 8px;
                    height: 8px;
                    background: #1e293b;
                    transform: rotate(45deg);
                }
                
                svg {
                    width: 24px;
                    height: 24px;
                }
            </style>
            
            <button class="sos-button pulsing" aria-label="Emergency SOS">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                    <line x1="12" y1="9" x2="12" y2="13"></line>
                    <circle cx="12" cy="17" r="1"></circle>
                </svg>
            </button>
            <div class="tooltip" role="status">Emergency SOS</div>
        `;
    }

    setupEventListeners() {
        const button = this.shadowRoot.querySelector('.sos-button');
        const tooltip = this.shadowRoot.querySelector('.tooltip');

        if (!button) return;

        this._onClick = (e) => {
            e.preventDefault();
            // Dispatch a custom event so host page can handle the SOS action (e.g., call API or show modal)
            this.dispatchEvent(new CustomEvent('sos-trigger', { bubbles: true, composed: true }));
            // provide simple visual feedback
            button.classList.remove('pulsing');
            setTimeout(() => button.classList.add('pulsing'), 600);
        };

        this._onMouseEnter = () => {
            if (tooltip) tooltip.classList.add('show');
        };

        this._onMouseLeave = () => {
            if (tooltip) tooltip.classList.remove('show');
        };

        button.addEventListener('click', this._onClick);
        button.addEventListener('mouseenter', this._onMouseEnter);
        button.addEventListener('mouseleave', this._onMouseLeave);
    }

    disconnectedCallback() {
        const button = this.shadowRoot && this.shadowRoot.querySelector('.sos-button');
        if (!button) return;
        if (this._onClick) button.removeEventListener('click', this._onClick);
        if (this._onMouseEnter) button.removeEventListener('mouseenter', this._onMouseEnter);
        if (this._onMouseLeave) button.removeEventListener('mouseleave', this._onMouseLeave);
    }
}

customElements.define('emergency-sos', EmergencySOS);