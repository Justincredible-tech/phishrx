/**
 * Nursing Phishing Template Generator
 * Main Application Module
 *
 * Handles UI state, event handlers, and rendering
 */

const App = {
    // Current application state
    state: {
        templateType: 'email',      // 'email', 'credential', 'landing', 'sms'
        previewMode: 'desktop',     // 'desktop', 'mobile', 'raw'
        category: '',
        templateId: '',
        difficulty: 5,
        triggers: ['urgency'],
        role: 'bedside-rn',
        variables: {},
        currentTemplate: null,
        customImages: {
            logo: null,
            header: null
        },
        ctaButton: {
            text: '',
            color: '#1a7f7f'
        },
        wysiwygEdits: {
            subject: null,
            body: null
        }
    },

    /**
     * Initialize the application
     */
    init() {
        App.bindEvents();
        App.loadInitialState();
        App.updateUI();
        // Initialize icons after a short delay to ensure DOM is ready
        setTimeout(() => App.initIcons(), 100);
    },

    /**
     * Initialize Lucide icons
     */
    initIcons() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    },

    /**
     * Bind all event handlers
     */
    bindEvents() {
        const self = App; // Explicit reference to avoid 'this' context issues

        // Template type tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => self.handleTemplateTypeChange(e));
        });

        // Preview tabs
        document.querySelectorAll('.preview-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => self.handlePreviewModeChange(e));
        });

        // Category select
        const categorySelect = document.getElementById('scenarioCategory');
        if (categorySelect) {
            categorySelect.addEventListener('change', (e) => {
                self.handleCategoryChange(e.target.value);
            });
        }

        // Template select
        const templateSelect = document.getElementById('specificTemplate');
        if (templateSelect) {
            templateSelect.addEventListener('change', (e) => {
                self.handleTemplateChange(e.target.value);
            });
        }

        // Role select
        const roleSelect = document.getElementById('targetRole');
        if (roleSelect) {
            console.log('Role select element found, binding event');
            roleSelect.addEventListener('change', (e) => {
                console.log('Role changed to:', e.target.value);
                self.state.role = e.target.value;
                self.state.variables.Role = e.target.value;
                self.generatePreview();
            });
        } else {
            console.error('Role select element NOT found!');
        }

        // Image uploads
        self.bindImageUploads();

        // Difficulty slider
        const difficultySlider = document.getElementById('difficulty');
        if (difficultySlider) {
            difficultySlider.addEventListener('input', (e) => {
                self.handleDifficultyChange(parseInt(e.target.value));
            });
        }

        // Trigger checkboxes
        document.querySelectorAll('input[name="triggers"]').forEach(checkbox => {
            checkbox.addEventListener('change', () => self.handleTriggersChange());
        });

        // Variable inputs
        self.bindVariableInputs();

        // CTA button inputs
        self.bindCtaInputs();

        // Export buttons
        document.getElementById('exportRawHtml')?.addEventListener('click', () => self.exportTemplate('raw'));
        document.getElementById('exportGophish')?.addEventListener('click', () => self.exportTemplate('gophish'));
        document.getElementById('exportText')?.addEventListener('click', () => self.exportTemplate('text'));
        document.getElementById('exportJson')?.addEventListener('click', () => self.exportTemplate('json'));

        // Copy button
        document.getElementById('copyToClipboard')?.addEventListener('click', () => self.copyToClipboard());
    },

    /**
     * Bind variable input events
     */
    bindVariableInputs() {
        const self = App;
        const variableInputs = {
            varFirstName: 'FirstName',
            varLastName: 'LastName',
            varEmail: 'Email',
            varHospital: 'Hospital',
            varUnit: 'Unit',
            varManager: 'ManagerName',
            varLicenseState: 'LicenseState',
            varPlatform: 'Platform',
            senderName: 'SenderName',
            senderEmail: 'SenderEmail'
        };

        Object.entries(variableInputs).forEach(([inputId, varName]) => {
            const input = document.getElementById(inputId);
            if (input) {
                input.addEventListener('input', (e) => {
                    self.state.variables[varName] = e.target.value;
                    self.generatePreview();
                });
            }
        });
    },

    /**
     * Bind CTA button input events
     */
    bindCtaInputs() {
        const self = App;

        // CTA Text
        const ctaText = document.getElementById('ctaText');
        if (ctaText) {
            ctaText.addEventListener('input', (e) => {
                self.state.ctaButton.text = e.target.value;
                self.generatePreview();
            });
        }

        // CTA Color (color picker)
        const ctaColor = document.getElementById('ctaColor');
        const ctaColorHex = document.getElementById('ctaColorHex');

        if (ctaColor) {
            ctaColor.addEventListener('input', (e) => {
                self.state.ctaButton.color = e.target.value;
                if (ctaColorHex) ctaColorHex.value = e.target.value;
                self.generatePreview();
            });
        }

        if (ctaColorHex) {
            ctaColorHex.addEventListener('input', (e) => {
                let value = e.target.value;
                // Add # if not present
                if (value && !value.startsWith('#')) {
                    value = '#' + value;
                }
                // Validate hex color
                if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
                    self.state.ctaButton.color = value;
                    if (ctaColor) ctaColor.value = value;
                    self.generatePreview();
                }
            });
        }
    },

    /**
     * Enable WYSIWYG editing on the preview
     */
    enableWysiwygEditing() {
        const self = App;
        const previewBody = document.getElementById('previewBody');
        const previewSubject = document.getElementById('previewSubject');

        if (!previewBody || self.state.templateType !== 'email') return;

        // Add WYSIWYG class
        previewBody.classList.add('wysiwyg-enabled');

        // Make subject editable
        if (previewSubject) {
            previewSubject.classList.add('editable');
            previewSubject.setAttribute('contenteditable', 'true');
            previewSubject.addEventListener('input', (e) => {
                self.state.wysiwygEdits.subject = e.target.textContent;
            });
            previewSubject.addEventListener('blur', (e) => {
                self.syncWysiwygToForm();
            });
        }

        // Make editable elements in body
        self.makeBodyEditable(previewBody);
    },

    /**
     * Make body elements editable
     */
    makeBodyEditable(container) {
        const self = App;

        // Find paragraphs and make them editable
        const editableElements = container.querySelectorAll('p:not(.placeholder-text), li, h1, h2, h3, h4, h5, h6');
        editableElements.forEach((el, index) => {
            // Skip elements that contain only images or special content
            if (el.querySelector('img') && el.textContent.trim() === '') return;

            el.setAttribute('data-editable', 'true');
            el.setAttribute('data-edit-index', index);
            el.setAttribute('contenteditable', 'true');

            el.addEventListener('focus', () => {
                el.dataset.originalContent = el.innerHTML;
            });

            el.addEventListener('blur', () => {
                if (el.innerHTML !== el.dataset.originalContent) {
                    self.captureBodyEdit(container);
                }
            });
        });

        // Make CTA buttons editable
        const ctaButtons = container.querySelectorAll('.cta-button');
        ctaButtons.forEach(btn => {
            btn.setAttribute('contenteditable', 'true');
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent link navigation
            });
            btn.addEventListener('blur', () => {
                self.state.ctaButton.text = btn.textContent.replace(' - Act Now', '').trim();
                // Update the form field
                const ctaTextInput = document.getElementById('ctaText');
                if (ctaTextInput) {
                    ctaTextInput.value = self.state.ctaButton.text;
                }
            });
        });
    },

    /**
     * Capture body edits
     */
    captureBodyEdit(container) {
        const self = App;
        self.state.wysiwygEdits.body = container.innerHTML;
    },

    /**
     * Sync WYSIWYG edits back to form (for reference)
     */
    syncWysiwygToForm() {
        // This method can be expanded to sync edits back to specific form fields
        // For now, we just capture the raw edited content
    },

    /**
     * Clear WYSIWYG edits
     */
    clearWysiwygEdits() {
        App.state.wysiwygEdits = {
            subject: null,
            body: null
        };
    },

    /**
     * Load initial state
     */
    loadInitialState() {
        // Set default variables
        App.state.variables = {
            FirstName: 'Sarah',
            LastName: 'Johnson',
            Email: 'sarah.johnson@hospital.org',
            Hospital: 'Memorial General Hospital',
            Unit: 'ICU',
            ManagerName: 'Jennifer Smith',
            LicenseState: 'CA',
            Platform: 'epic',
            SenderName: '',
            SenderEmail: ''
        };

        // Populate form fields with defaults
        App.populateFormDefaults();
    },

    /**
     * Populate form fields with default values
     */
    populateFormDefaults() {
        const fieldMappings = {
            varFirstName: 'FirstName',
            varLastName: 'LastName',
            varEmail: 'Email',
            varHospital: 'Hospital',
            varUnit: 'Unit',
            varManager: 'ManagerName',
            varLicenseState: 'LicenseState',
            varPlatform: 'Platform'
        };

        Object.entries(fieldMappings).forEach(([inputId, varName]) => {
            const input = document.getElementById(inputId);
            if (input && App.state.variables[varName]) {
                input.value = App.state.variables[varName];
            }
        });

        // Set initial role
        const roleSelect = document.getElementById('targetRole');
        if (roleSelect) {
            App.state.role = roleSelect.value;
        }

        // Set initial CTA button color
        const ctaColor = document.getElementById('ctaColor');
        const ctaColorHex = document.getElementById('ctaColorHex');
        if (ctaColor) ctaColor.value = App.state.ctaButton.color;
        if (ctaColorHex) ctaColorHex.value = App.state.ctaButton.color;

        // Set initial triggers
        App.handleTriggersChange();
    },

    /**
     * Handle template type change (Email/Landing/SMS)
     */
    handleTemplateTypeChange(e) {
        const type = e.target.dataset.type;
        App.state.templateType = type;

        // Update tab UI
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.type === type);
        });

        // Update form visibility
        App.updateFormForType(type);

        // Update preview visibility
        App.updatePreviewForType(type);

        // Reset selections
        App.state.category = '';
        App.state.templateId = '';
        App.state.currentTemplate = null;

        App.updateUI();
    },

    /**
     * Bind image upload events
     */
    bindImageUploads() {
        const self = App;

        // Logo upload
        const logoUpload = document.getElementById('logoUpload');
        const clearLogo = document.getElementById('clearLogo');
        if (logoUpload) {
            logoUpload.addEventListener('change', (e) => self.handleImageUpload(e, 'logo'));
        }
        if (clearLogo) {
            clearLogo.addEventListener('click', () => self.clearImage('logo'));
        }

        // Header upload
        const headerUpload = document.getElementById('headerUpload');
        const clearHeader = document.getElementById('clearHeader');
        if (headerUpload) {
            headerUpload.addEventListener('change', (e) => self.handleImageUpload(e, 'header'));
        }
        if (clearHeader) {
            clearHeader.addEventListener('click', () => self.clearImage('header'));
        }
    },

    /**
     * Handle image upload
     */
    handleImageUpload(e, type) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            App.state.customImages[type] = event.target.result;

            // Update UI
            const fileNameEl = document.getElementById(type === 'logo' ? 'logoFileName' : 'headerFileName');
            const previewEl = document.getElementById(type === 'logo' ? 'logoPreview' : 'headerPreview');
            const clearBtn = document.getElementById(type === 'logo' ? 'clearLogo' : 'clearHeader');

            if (fileNameEl) fileNameEl.textContent = file.name;
            if (previewEl) previewEl.innerHTML = `<img src="${event.target.result}" alt="${type}">`;
            if (clearBtn) clearBtn.style.display = 'flex';

            App.generatePreview();
        };
        reader.readAsDataURL(file);
    },

    /**
     * Clear uploaded image
     */
    clearImage(type) {
        App.state.customImages[type] = null;

        const inputEl = document.getElementById(type === 'logo' ? 'logoUpload' : 'headerUpload');
        const fileNameEl = document.getElementById(type === 'logo' ? 'logoFileName' : 'headerFileName');
        const previewEl = document.getElementById(type === 'logo' ? 'logoPreview' : 'headerPreview');
        const clearBtn = document.getElementById(type === 'logo' ? 'clearLogo' : 'clearHeader');

        if (inputEl) inputEl.value = '';
        if (fileNameEl) fileNameEl.textContent = 'No file chosen';
        if (previewEl) previewEl.innerHTML = '';
        if (clearBtn) clearBtn.style.display = 'none';

        App.generatePreview();
    },

    /**
     * Update form elements based on template type
     */
    updateFormForType(type) {
        const categoryGroup = document.getElementById('scenarioCategory')?.closest('.form-group');
        const templateGroup = document.getElementById('specificTemplate')?.closest('.form-group');
        const senderConfig = document.getElementById('senderConfig');
        const ctaConfig = document.getElementById('ctaConfig');
        const brandingSection = document.getElementById('brandingSection');
        const triggersGroup = document.getElementById('triggersGroup');
        const roleGroup = document.getElementById('targetRole')?.closest('.form-group');

        if (type === 'email') {
            categoryGroup?.classList.remove('hidden');
            templateGroup?.classList.remove('hidden');
            senderConfig?.classList.remove('hidden');
            ctaConfig?.classList.remove('hidden');
            brandingSection?.classList.remove('hidden');
            triggersGroup?.classList.remove('hidden');
            roleGroup?.classList.remove('hidden');

            // Reset category options for email
            App.populateCategorySelect();
        } else if (type === 'credential') {
            categoryGroup?.classList.add('hidden');
            templateGroup?.classList.remove('hidden');
            senderConfig?.classList.add('hidden');
            ctaConfig?.classList.add('hidden');
            brandingSection?.classList.remove('hidden');
            triggersGroup?.classList.add('hidden');
            roleGroup?.classList.add('hidden');

            // Populate credential capture templates
            App.populateCredentialTemplates();
        } else if (type === 'sms') {
            categoryGroup?.classList.add('hidden');
            templateGroup?.classList.remove('hidden');
            senderConfig?.classList.add('hidden');
            ctaConfig?.classList.add('hidden');
            brandingSection?.classList.add('hidden');
            triggersGroup?.classList.remove('hidden');
            roleGroup?.classList.remove('hidden');

            // Populate SMS templates directly
            App.populateSmsTemplates();
        } else if (type === 'landing') {
            categoryGroup?.classList.add('hidden');
            templateGroup?.classList.remove('hidden');
            senderConfig?.classList.add('hidden');
            ctaConfig?.classList.add('hidden');
            brandingSection?.classList.remove('hidden');
            triggersGroup?.classList.add('hidden');
            roleGroup?.classList.add('hidden');

            // Populate landing page templates
            App.populateLandingTemplates();
        }
    },

    /**
     * Update preview visibility based on template type
     */
    updatePreviewForType(type) {
        const desktopPreview = document.getElementById('desktopPreview');
        const mobilePreview = document.getElementById('mobilePreview');
        const rawPreview = document.getElementById('rawPreview');
        const smsPreview = document.getElementById('smsPreview');
        const landingPreview = document.getElementById('landingPreview');
        const credentialPreview = document.getElementById('credentialPreview');

        // Hide all first
        [desktopPreview, mobilePreview, rawPreview, smsPreview, landingPreview, credentialPreview].forEach(el => {
            if (el) el.style.display = 'none';
        });

        // Show appropriate preview
        if (type === 'sms') {
            if (smsPreview) smsPreview.style.display = 'flex';
            document.querySelectorAll('.preview-frame').forEach(el => el.classList.remove('active'));
            smsPreview?.classList.add('active');
        } else if (type === 'landing') {
            if (landingPreview) landingPreview.style.display = 'block';
            document.querySelectorAll('.preview-frame').forEach(el => el.classList.remove('active'));
            landingPreview?.classList.add('active');
        } else if (type === 'credential') {
            if (credentialPreview) credentialPreview.style.display = 'block';
            document.querySelectorAll('.preview-frame').forEach(el => el.classList.remove('active'));
            credentialPreview?.classList.add('active');
        } else {
            // Email - show based on current preview mode
            App.updatePreviewMode(App.state.previewMode);
        }
    },

    /**
     * Handle preview mode change
     */
    handlePreviewModeChange(e) {
        const mode = e.target.dataset.preview;
        App.state.previewMode = mode;

        // Update tab UI
        document.querySelectorAll('.preview-tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.preview === mode);
        });

        App.updatePreviewMode(mode);
    },

    /**
     * Update preview mode display
     */
    updatePreviewMode(mode) {
        if (App.state.templateType !== 'email') return;

        const desktopPreview = document.getElementById('desktopPreview');
        const mobilePreview = document.getElementById('mobilePreview');
        const rawPreview = document.getElementById('rawPreview');

        [desktopPreview, mobilePreview, rawPreview].forEach(el => {
            if (el) {
                el.style.display = 'none';
                el.classList.remove('active');
            }
        });

        const activePreview = mode === 'desktop' ? desktopPreview :
            mode === 'mobile' ? mobilePreview : rawPreview;

        if (activePreview) {
            activePreview.style.display = mode === 'mobile' ? 'flex' : 'block';
            activePreview.classList.add('active');
        }
    },

    /**
     * Handle category change
     */
    handleCategoryChange(category) {
        console.log('Category changed to:', category); // Debug log

        App.state.category = category;
        App.state.templateId = '';
        App.state.currentTemplate = null;

        const templateSelect = document.getElementById('specificTemplate');
        if (!templateSelect) {
            console.error('Template select element not found');
            return;
        }

        if (!category) {
            templateSelect.innerHTML = '<option value="">Select a category first...</option>';
            templateSelect.disabled = true;
            App.clearPreview();
            return;
        }

        // Populate templates for this category
        const templates = Generator.getTemplatesForCategory('email', category);
        console.log('Templates found:', templates.length); // Debug log

        templateSelect.innerHTML = '<option value="">Select a template...</option>';

        templates.forEach(template => {
            const option = document.createElement('option');
            option.value = template.id;
            option.textContent = `${template.name} (Difficulty: ${template.difficulty})`;
            templateSelect.appendChild(option);
        });

        templateSelect.disabled = false;
        App.clearPreview();
    },

    /**
     * Handle template change
     */
    handleTemplateChange(templateId) {
        App.state.templateId = templateId;

        // Clear WYSIWYG edits when switching templates
        App.clearWysiwygEdits();

        if (!templateId) {
            App.state.currentTemplate = null;
            App.clearPreview();
            return;
        }

        App.generatePreview();
    },

    /**
     * Handle difficulty change
     */
    handleDifficultyChange(level) {
        App.state.difficulty = level;

        // Update display
        const valueEl = document.getElementById('difficultyValue');
        const labelEl = document.getElementById('difficultyLabel');

        if (valueEl) valueEl.textContent = level;
        if (labelEl) labelEl.textContent = `(${DIFFICULTY_LABELS[level] || 'Unknown'})`;

        App.generatePreview();
    },

    /**
     * Handle triggers change
     */
    handleTriggersChange() {
        const checkboxes = document.querySelectorAll('input[name="triggers"]:checked');
        App.state.triggers = Array.from(checkboxes).map(cb => cb.value);
        App.generatePreview();
    },

    /**
     * Populate category select for email templates
     */
    populateCategorySelect() {
        const select = document.getElementById('scenarioCategory');
        if (!select) return;

        const categories = Generator.getCategories('email');

        select.innerHTML = '<option value="">Select a category...</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = `${cat.icon} ${cat.name} (${cat.templateCount} templates)`;
            select.appendChild(option);
        });
    },

    /**
     * Populate SMS templates
     */
    populateSmsTemplates() {
        const select = document.getElementById('specificTemplate');
        if (!select) return;

        const templates = Generator.getTemplatesForCategory('sms');

        select.innerHTML = '<option value="">Select an SMS template...</option>';
        templates.forEach(template => {
            const option = document.createElement('option');
            option.value = template.id;
            option.textContent = `${template.name} (Difficulty: ${template.difficulty})`;
            select.appendChild(option);
        });

        select.disabled = false;
    },

    /**
     * Populate landing page templates
     */
    populateLandingTemplates() {
        const select = document.getElementById('specificTemplate');
        if (!select) return;

        const templates = Generator.getTemplatesForCategory('landing');

        select.innerHTML = '<option value="">Select an educational page...</option>';
        templates.forEach(template => {
            const option = document.createElement('option');
            option.value = template.id;
            option.textContent = template.name;
            select.appendChild(option);
        });

        select.disabled = false;
    },

    /**
     * Populate credential capture templates
     */
    populateCredentialTemplates() {
        const select = document.getElementById('specificTemplate');
        if (!select) return;

        const templates = Generator.getTemplatesForCategory('credential');

        select.innerHTML = '<option value="">Select a login page...</option>';
        templates.forEach(template => {
            const option = document.createElement('option');
            option.value = template.id;
            option.textContent = `${template.name} (Difficulty: ${template.difficulty})`;
            select.appendChild(option);
        });

        select.disabled = false;
    },

    /**
     * Generate and display preview
     */
    generatePreview() {
        const { templateType, templateId, category, difficulty, variables, role, triggers, customImages, ctaButton } = App.state;

        if (!templateId) {
            App.clearPreview();
            return;
        }

        // Add custom logo to variables if uploaded
        const mergedVariables = { ...variables };
        if (customImages.logo) {
            mergedVariables.CustomLogo = `<img src="${customImages.logo}" alt="Logo" class="custom-logo">`;
        } else {
            mergedVariables.CustomLogo = '';
        }
        if (customImages.header) {
            mergedVariables.CustomHeader = `<img src="${customImages.header}" alt="Header" class="custom-header">`;
        } else {
            mergedVariables.CustomHeader = '';
        }

        let generated;

        if (templateType === 'email') {
            generated = Generator.generateEmail(category, templateId, {
                difficulty,
                variables: mergedVariables,
                role,
                triggers,
                preserveGophish: false,
                ctaButton: ctaButton
            });
        } else if (templateType === 'credential') {
            generated = Generator.generateCredentialPage(templateId, {
                variables: mergedVariables,
                preserveGophish: false
            });
        } else if (templateType === 'sms') {
            generated = Generator.generateSms(templateId, {
                difficulty,
                variables: mergedVariables,
                role,
                triggers,
                preserveGophish: false
            });
        } else if (templateType === 'landing') {
            generated = Generator.generateLandingPage(templateId, {
                variables: mergedVariables,
                preserveGophish: false
            });
        }

        if (generated?.error) {
            console.error(generated.error);
            return;
        }

        App.state.currentTemplate = generated;
        App.renderPreview(generated);
        App.updateTemplateInfo(generated);
    },

    /**
     * Render preview based on template type
     */
    renderPreview(template) {
        if (App.state.templateType === 'email') {
            App.renderEmailPreview(template);
        } else if (App.state.templateType === 'credential') {
            App.renderCredentialPreview(template);
        } else if (App.state.templateType === 'sms') {
            App.renderSmsPreview(template);
        } else if (App.state.templateType === 'landing') {
            App.renderLandingPreview(template);
        }
    },

    /**
     * Render email preview
     */
    renderEmailPreview(template) {
        // Desktop preview
        const previewSender = document.getElementById('previewSender');
        const previewSenderEmail = document.getElementById('previewSenderEmail');
        const previewSubject = document.getElementById('previewSubject');
        const previewBody = document.getElementById('previewBody');
        const previewDate = document.getElementById('previewDate');

        // Use WYSIWYG edits if available, otherwise use template
        const displaySubject = App.state.wysiwygEdits.subject || template.subject;
        const displayBody = App.state.wysiwygEdits.body || template.body;

        if (previewSender) previewSender.textContent = template.senderName;
        if (previewSenderEmail) previewSenderEmail.textContent = `<${template.senderEmail}>`;
        if (previewSubject) {
            previewSubject.textContent = displaySubject;
            // Remove old contenteditable to reset
            previewSubject.removeAttribute('contenteditable');
            previewSubject.classList.remove('editable');
        }
        if (previewBody) {
            previewBody.innerHTML = displayBody;
            previewBody.classList.remove('wysiwyg-enabled');
        }
        if (previewDate) previewDate.textContent = App.formatPreviewDate();

        // Mobile preview
        const mobilePreviewSender = document.getElementById('mobilePreviewSender');
        const mobilePreviewSubject = document.getElementById('mobilePreviewSubject');
        const mobilePreviewBody = document.getElementById('mobilePreviewBody');
        const mobilePreviewDate = document.getElementById('mobilePreviewDate');

        if (mobilePreviewSender) mobilePreviewSender.textContent = template.senderName;
        if (mobilePreviewSubject) mobilePreviewSubject.textContent = displaySubject;
        if (mobilePreviewBody) mobilePreviewBody.innerHTML = displayBody;
        if (mobilePreviewDate) mobilePreviewDate.textContent = App.formatPreviewTime();

        // Raw HTML preview
        const rawCode = document.getElementById('rawCode');
        if (rawCode) {
            rawCode.textContent = template.fullHtml;
        }

        // Apply platform theme
        const bodies = document.querySelectorAll('.email-body');
        bodies.forEach(body => {
            body.className = 'email-body';
            const platform = App.state.variables.Platform || 'microsoft365';
            body.classList.add(`${platform}-theme`);
        });

        // Enable WYSIWYG editing after rendering
        App.enableWysiwygEditing();
    },

    /**
     * Render SMS preview
     */
    renderSmsPreview(template) {
        const smsContent = document.getElementById('smsContent');
        const charCount = document.getElementById('charCount');
        const smsSender = document.getElementById('smsSender');

        if (smsContent) smsContent.textContent = template.message;
        if (charCount) {
            charCount.textContent = template.characterCount;
            charCount.style.color = template.characterCount > 160 ? '#ef4444' : 'inherit';
        }
        if (smsSender) smsSender.textContent = 'Unknown Number';
    },

    /**
     * Render landing page preview
     */
    renderLandingPreview(template) {
        const landingFrame = document.getElementById('landingFrame');
        if (landingFrame) {
            landingFrame.srcdoc = template.html;
        }
    },

    /**
     * Render credential capture preview
     */
    renderCredentialPreview(template) {
        const credentialFrame = document.getElementById('credentialFrame');
        if (credentialFrame) {
            credentialFrame.srcdoc = template.html;
        }
    },

    /**
     * Clear preview
     */
    clearPreview() {
        App.state.currentTemplate = null;
        App.clearWysiwygEdits();

        // Clear email preview
        const previewBody = document.getElementById('previewBody');
        if (previewBody) {
            previewBody.innerHTML = '<p class="placeholder-text">Select a template to preview...</p>';
        }

        const mobilePreviewBody = document.getElementById('mobilePreviewBody');
        if (mobilePreviewBody) {
            mobilePreviewBody.innerHTML = '<p class="placeholder-text">Select a template to preview...</p>';
        }

        const rawCode = document.getElementById('rawCode');
        if (rawCode) {
            rawCode.textContent = 'Select a template to view raw HTML...';
        }

        // Clear SMS preview
        const smsContent = document.getElementById('smsContent');
        if (smsContent) {
            smsContent.textContent = 'Select a template to preview...';
        }

        // Clear landing preview
        const landingFrame = document.getElementById('landingFrame');
        if (landingFrame) {
            landingFrame.srcdoc = '<p>Select a landing page template...</p>';
        }

        // Clear template info
        App.clearTemplateInfo();
    },

    /**
     * Update template info panel
     */
    updateTemplateInfo(template) {
        const infoDifficulty = document.getElementById('infodifficulty');
        const infoTrigger = document.getElementById('infoTrigger');
        const infoBestFor = document.getElementById('infoBestFor');
        const infoEthical = document.getElementById('infoEthical');

        if (infoDifficulty) {
            infoDifficulty.textContent = `${template.difficulty}/10 (${DIFFICULTY_LABELS[template.difficulty] || 'Unknown'})`;
        }
        if (infoTrigger) {
            // Use friendly trigger names from TRIGGERS constant
            const friendlyTriggers = template.triggers?.map(t => {
                return TRIGGERS[t]?.name || t;
            }).join(', ') || '-';
            infoTrigger.textContent = friendlyTriggers;
        }
        if (infoBestFor) {
            infoBestFor.textContent = template.bestFor?.join(', ') || '-';
        }
        if (infoEthical) {
            infoEthical.textContent = template.ethicalNote || '-';
        }
    },

    /**
     * Clear template info
     */
    clearTemplateInfo() {
        ['infodifficulty', 'infoTrigger', 'infoBestFor', 'infoEthical'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.textContent = '-';
        });
    },

    /**
     * Export template in specified format
     */
    exportTemplate(format) {
        const template = App.state.currentTemplate;
        if (!template) {
            alert('Please select a template first.');
            return;
        }

        let exported;
        const variables = App.state.variables;

        switch (format) {
            case 'raw':
                if (App.state.templateType === 'landing' || App.state.templateType === 'credential') {
                    exported = Export.toLandingPageHtml(template, variables);
                } else {
                    exported = Export.toRawHtml(template, variables);
                }
                break;
            case 'gophish':
                if (App.state.templateType === 'landing' || App.state.templateType === 'credential') {
                    exported = Export.toLandingPageHtml(template, variables);
                } else {
                    // Regenerate with Gophish variables preserved
                    const gophishTemplate = Generator.generateEmail(
                        App.state.category,
                        App.state.templateId,
                        {
                            difficulty: App.state.difficulty,
                            variables: variables,
                            role: App.state.role,
                            triggers: App.state.triggers,
                            preserveGophish: true
                        }
                    );
                    exported = Export.toGophish(gophishTemplate);
                }
                break;
            case 'text':
                if (App.state.templateType === 'sms') {
                    exported = Export.toSmsText(template);
                } else if (App.state.templateType === 'landing' || App.state.templateType === 'credential') {
                    exported = Export.toLandingPageHtml(template, variables);
                } else {
                    exported = Export.toPlainText(template, variables);
                }
                break;
            case 'json':
                exported = Export.toJsonBundle(template, {
                    includeEducational: true,
                    variables
                });
                break;
            default:
                console.error('Unknown export format:', format);
                return;
        }

        if (exported?.error) {
            alert(exported.error);
            return;
        }

        Export.downloadFile(exported.content, exported.filename, exported.mimeType);
    },

    /**
     * Copy current template to clipboard
     */
    async copyToClipboard() {
        const template = App.state.currentTemplate;
        if (!template) {
            alert('Please select a template first.');
            return;
        }

        let content;
        if (App.state.templateType === 'sms') {
            content = template.message;
        } else if (App.state.templateType === 'landing' || App.state.templateType === 'credential') {
            content = template.html;
        } else {
            content = template.fullHtml;
        }

        const result = await Export.copyToClipboard(content);
        const feedback = document.getElementById('copyFeedback');

        if (result.success) {
            if (feedback) {
                feedback.textContent = 'Copied!';
                feedback.classList.add('show');
                setTimeout(() => {
                    feedback.classList.remove('show');
                }, 2000);
            }
        } else {
            alert('Failed to copy to clipboard');
        }
    },

    /**
     * Format date for preview
     */
    formatPreviewDate() {
        const now = new Date();
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        return `${now.toLocaleDateString('en-US', options)} at ${App.formatPreviewTime()}`;
    },

    /**
     * Format time for preview
     */
    formatPreviewTime() {
        return new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit'
        });
    },

    /**
     * Update UI elements
     */
    updateUI() {
        App.populateCategorySelect();
        App.initIcons();
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
