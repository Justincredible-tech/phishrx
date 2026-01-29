/**
 * Nursing Phishing Template Generator
 * Generator Module
 *
 * Handles variable substitution, difficulty scaling, and template generation
 */

// Helper function for date formatting (defined before Generator object)
function formatDateHelper(date) {
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function formatTimeHelper(date) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

const Generator = {
    // Default variable values
    defaultVariables: {
        FirstName: '{{.FirstName}}',
        LastName: '{{.LastName}}',
        Email: '{{.Email}}',
        Hospital: '{{.Hospital}}',
        Unit: '{{.Unit}}',
        Department: '{{.Department}}',
        ManagerName: '{{.ManagerName}}',
        ManagerEmail: '{{.ManagerEmail}}',
        LicenseState: '{{.LicenseState}}',
        LicenseNumber: '{{.LicenseNumber}}',
        Platform: 'Epic',
        URL: '{{.URL}}',
        TrackingURL: '{{.TrackingURL}}',
        // Dynamic date variables
        ShiftDate: formatDateHelper(new Date(Date.now() + 86400000)), // Tomorrow
        SwapDate: formatDateHelper(new Date(Date.now() + 172800000)), // Day after tomorrow
        Deadline: formatDateHelper(new Date(Date.now() + 604800000)), // 1 week
        ExpiryDate: formatDateHelper(new Date(Date.now() + 259200000)), // 3 days
        EffectiveDate: formatDateHelper(new Date()),
        PayPeriod: formatDateHelper(new Date(Date.now() - 604800000)), // Last week
        AccessTime: formatTimeHelper(new Date()),
        Year: new Date().getFullYear().toString(),
        TaxYear: (new Date().getFullYear() - 1).toString(),
        // Placeholder values
        ColleagueName: 'Sarah Johnson',
        PatientInitials: 'J.D.',
        Workstation: 'WS-ICU-042',
        DeviceName: 'Alaris Infusion Pump',
        ModelNumber: 'PC-8015',
        VendorName: 'MedSupply Inc.',
        InvoiceNumber: 'INV-2024-0847',
        Amount: '2,450.00',
        DueDate: formatDateHelper(new Date(Date.now() + 1209600000)), // 2 weeks
        CurrentTerm: '12 months',
        ContractValue: '45,000',
        CEHours: '12',
        CaseNumber: 'VER-2024-' + Math.floor(Math.random() * 9000 + 1000)
    },

    /**
     * Format date as Month Day, Year
     */
    formatDate(date) {
        const options = { month: 'long', day: 'numeric', year: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    },

    /**
     * Format time as HH:MM AM/PM
     */
    formatTime(date) {
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    },

    /**
     * Get difficulty tier based on numeric level
     * @param {number} level - Difficulty level 1-10
     * @returns {string} - 'low', 'medium', or 'high'
     */
    getDifficultyTier(level) {
        if (level <= 3) return 'low';
        if (level <= 7) return 'medium';
        return 'high';
    },

    /**
     * Substitute variables in template string
     * @param {string} template - Template with {{.Variable}} placeholders
     * @param {Object} variables - Variable values to substitute
     * @param {boolean} preserveGophish - Keep Gophish variables unsubstituted
     * @returns {string} - Processed template
     */
    substituteVariables(template, variables, preserveGophish = false) {
        if (!template) return '';

        const gophishVars = ['URL', 'TrackingURL', 'RId', 'FirstName', 'LastName', 'Email', 'Position'];
        const mergedVars = { ...this.defaultVariables, ...variables };

        let result = template;

        // Replace all {{.Variable}} patterns
        result = result.replace(/\{\{\.(\w+)\}\}/g, (match, varName) => {
            // If preserving Gophish variables, don't substitute them
            if (preserveGophish && gophishVars.includes(varName)) {
                return match;
            }

            // Return the variable value or the original placeholder
            return mergedVars[varName] !== undefined ? mergedVars[varName] : match;
        });

        return result;
    },

    /**
     * Apply difficulty modifications to template content
     * @param {Object} template - Template object with high/medium/low variants
     * @param {number} difficultyLevel - 1-10 difficulty level
     * @returns {Object} - Modified template content
     */
    applyDifficultyScaling(template, difficultyLevel) {
        const tier = this.getDifficultyTier(difficultyLevel);

        // Get the appropriate content tier
        const subject = template.subject ? template.subject[tier] : '';
        const body = template.body ? template.body[tier] : '';
        const sender = template.sender ? template.sender[tier] : { name: '', email: '' };

        return {
            subject,
            body,
            senderName: sender.name,
            senderEmail: sender.email,
            tier
        };
    },

    /**
     * Generate a complete email template
     * @param {string} category - Template category (e.g., 'scheduling')
     * @param {string} templateId - Specific template ID
     * @param {Object} options - Generation options
     * @returns {Object} - Complete generated template
     */
    generateEmail(category, templateId, options = {}) {
        const {
            difficulty = 5,
            variables = {},
            role = 'bedside-rn',
            triggers = ['urgency'],
            preserveGophish = false,
            ctaButton = { text: '', color: '' }
        } = options;

        // Get the template
        const categoryData = TEMPLATES.email[category];
        if (!categoryData) {
            return { error: 'Category not found' };
        }

        const template = categoryData.templates[templateId];
        if (!template) {
            return { error: 'Template not found' };
        }

        // Apply difficulty scaling
        const scaled = this.applyDifficultyScaling(template, difficulty);

        // Apply role-based modifications to variables
        const roleVariables = this.applyRoleModifications(variables, role);

        // Apply trigger-based content modifications
        let modifiedBody = scaled.body;
        modifiedBody = this.applyTriggerModifications(modifiedBody, triggers, difficulty);

        // Apply role-based content modifications (visible changes based on role)
        modifiedBody = this.applyRoleContentModifications(modifiedBody, role, roleVariables);

        // Substitute variables
        const processedSubject = this.substituteVariables(scaled.subject, roleVariables, preserveGophish);
        let processedBody = this.substituteVariables(modifiedBody, roleVariables, preserveGophish);

        // Allow user to override sender name and email
        let processedSenderName = roleVariables.SenderName && roleVariables.SenderName.trim()
            ? roleVariables.SenderName
            : this.substituteVariables(scaled.senderName, roleVariables, preserveGophish);
        let processedSenderEmail = roleVariables.SenderEmail && roleVariables.SenderEmail.trim()
            ? roleVariables.SenderEmail
            : this.substituteVariables(scaled.senderEmail, roleVariables, preserveGophish);

        // Add custom branding to body (so it shows in preview)
        let brandingHeader = '';
        if (roleVariables.CustomHeader) {
            brandingHeader += `<div style="margin-bottom: 20px;">${roleVariables.CustomHeader}</div>`;
        }
        if (roleVariables.CustomLogo) {
            brandingHeader += `<div style="margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #e0e0e0;">${roleVariables.CustomLogo}</div>`;
        }
        if (brandingHeader) {
            processedBody = brandingHeader + processedBody;
        }

        // Apply CTA button customization
        if (ctaButton.text || ctaButton.color) {
            processedBody = this.applyCtaCustomization(processedBody, ctaButton);
        }

        // Generate complete email HTML
        const fullHtml = this.generateEmailHtml(processedSubject, processedBody, {
            senderName: processedSenderName,
            senderEmail: processedSenderEmail,
            platform: roleVariables.Platform || 'microsoft365',
            customLogo: '',  // Already added to body
            customHeader: '',  // Already added to body
            ctaColor: ctaButton.color
        });

        return {
            name: template.name,
            category: categoryData.name,
            difficulty: difficulty,
            difficultyTier: scaled.tier,
            triggers: template.triggers,
            activeTriggers: triggers,
            bestFor: template.bestFor,
            ethicalNote: template.ethicalNote,
            subject: processedSubject,
            body: processedBody,
            senderName: processedSenderName,
            senderEmail: processedSenderEmail,
            fullHtml: fullHtml,
            plainText: this.htmlToPlainText(processedBody)
        };
    },

    /**
     * Apply role-based modifications to variables and content
     */
    applyRoleModifications(variables, role) {
        const modified = { ...variables };

        // Role-specific configurations
        const roleConfigs = {
            'bedside-rn': {
                title: 'RN',
                greeting: '',
                context: 'your patients',
                department: modified.Unit || 'your unit',
                credential: 'nursing license'
            },
            'lpn-lvn': {
                title: 'LPN',
                greeting: '',
                context: 'patient care',
                department: modified.Unit || 'your unit',
                credential: 'LPN license'
            },
            'travel-nurse': {
                title: 'RN',
                greeting: 'Traveler ',
                context: 'your current assignment',
                department: 'your assigned unit',
                credential: 'compact license and agency credentials'
            },
            'nurse-manager': {
                title: 'RN, MSN',
                greeting: '',
                context: 'your team and department',
                department: modified.Unit || 'your department',
                credential: 'nursing license and management credentials'
            },
            'admin': {
                title: '',
                greeting: '',
                context: 'hospital operations',
                department: 'your department',
                credential: 'employee credentials'
            }
        };

        const config = roleConfigs[role] || roleConfigs['bedside-rn'];

        modified.RoleTitle = config.title;
        modified.RoleGreeting = config.greeting;
        modified.RoleContext = config.context;
        modified.RoleDepartment = config.department;
        modified.RoleCredential = config.credential;

        // Build the full name with title
        if (modified.FirstName && modified.LastName && config.title) {
            modified.FullNameWithTitle = `${modified.FirstName} ${modified.LastName}, ${config.title}`;
        } else if (modified.FirstName && modified.LastName) {
            modified.FullNameWithTitle = `${modified.FirstName} ${modified.LastName}`;
        } else {
            modified.FullNameWithTitle = modified.FirstName || 'Staff Member';
        }

        return modified;
    },

    /**
     * Apply role-based content modifications - VISIBLE changes to email body
     */
    applyRoleContentModifications(body, role, variables) {
        let modified = body;

        // Role-specific content additions
        const roleContent = {
            'bedside-rn': {
                greeting: '',
                context: ''  // Default, no special additions
            },
            'lpn-lvn': {
                greeting: '',
                context: '<p style="font-size: 13px; color: #4b5563; font-style: italic;">This applies to all licensed practical/vocational nursing staff.</p>'
            },
            'travel-nurse': {
                greeting: '<p style="background: #e0f2fe; padding: 8px 12px; border-radius: 4px; font-size: 13px; margin-bottom: 12px;">📋 <strong>Travel/Agency Staff Notice:</strong> This message pertains to your current assignment at {{.Hospital}}. Please ensure your agency credentials are up to date.</p>',
                context: ''
            },
            'nurse-manager': {
                greeting: '<p style="background: #faf5ff; padding: 8px 12px; border-radius: 4px; font-size: 13px; margin-bottom: 12px;">👔 <strong>Management Notice:</strong> As a department leader, your prompt attention to this matter is requested. This may affect your team members as well.</p>',
                context: ''
            },
            'admin': {
                greeting: '<p style="background: #f0fdf4; padding: 8px 12px; border-radius: 4px; font-size: 13px; margin-bottom: 12px;">🏢 <strong>Administrative Staff:</strong> This communication is relevant to your role in hospital operations.</p>',
                context: ''
            }
        };

        const content = roleContent[role] || roleContent['bedside-rn'];

        // Add role-specific greeting at the beginning (after any custom branding)
        if (content.greeting) {
            // Find first <p> tag and insert before it
            const firstParagraph = modified.match(/<p[^>]*>/i);
            if (firstParagraph) {
                const greeting = this.substituteVariables(content.greeting, variables, false);
                modified = modified.replace(firstParagraph[0], greeting + firstParagraph[0]);
            }
        }

        // Add role-specific context before signature
        if (content.context) {
            if (modified.includes('<div class="email-signature">')) {
                modified = modified.replace('<div class="email-signature">', content.context + '<div class="email-signature">');
            } else {
                modified += content.context;
            }
        }

        return modified;
    },

    /**
     * Apply CTA button customization
     */
    applyCtaCustomization(body, ctaButton) {
        let modified = body;

        // Replace CTA button text if custom text is provided
        if (ctaButton.text && ctaButton.text.trim()) {
            // Match CTA buttons and replace the text content
            modified = modified.replace(
                /<a([^>]*class="[^"]*cta-button[^"]*"[^>]*)>([^<]*)<\/a>/gi,
                (match, attrs, originalText) => {
                    // Preserve the "- Act Now" suffix if it exists
                    const suffix = originalText.includes(' - Act Now') ? ' - Act Now' : '';
                    return `<a${attrs}>${ctaButton.text}${suffix}</a>`;
                }
            );
        }

        // Apply custom color inline if provided
        if (ctaButton.color && ctaButton.color.trim()) {
            modified = modified.replace(
                /<a([^>]*class="[^"]*cta-button[^"]*")([^>]*)>/gi,
                (match, beforeClass, afterClass) => {
                    // Check if there's already a style attribute
                    if (afterClass.includes('style="')) {
                        // Append to existing style
                        return `<a${beforeClass}${afterClass.replace(/style="([^"]*)"/, `style="$1 background: ${ctaButton.color};"`)}>`;
                    } else {
                        return `<a${beforeClass} style="background: ${ctaButton.color};"${afterClass}>`;
                    }
                }
            );
        }

        return modified;
    },

    /**
     * Apply trigger-based content modifications - VISIBLE changes
     */
    applyTriggerModifications(body, triggers, difficulty) {
        let modified = body;
        const triggerAdditions = [];

        // URGENCY (Time-Sensitive) - Add time pressure language
        if (triggers.includes('urgency')) {
            modified = modified.replace(
                /Please (complete|review|verify|update|confirm)/gi,
                'Please <strong>immediately</strong> $1'
            );
            modified = modified.replace(
                /<a href="([^"]*)" class="cta-button">([^<]*)<\/a>/i,
                '<a href="$1" class="cta-button">$2 - Act Now</a>'
            );
            triggerAdditions.push('<p style="color: #b91c1c; font-weight: 500;">This request requires your immediate attention.</p>');
        }

        // AUTHORITY (Official) - Add official/compliance language
        if (triggers.includes('authority')) {
            triggerAdditions.push('<p style="background: #fef3c7; padding: 8px 12px; border-radius: 4px; font-size: 13px;"><strong>Official Notice:</strong> This request comes from hospital administration and requires compliance.</p>');
        }

        // FEAR (Consequence) - Add consequence language
        if (triggers.includes('fear')) {
            triggerAdditions.push('<p style="color: #991b1b; font-size: 13px;"><strong>Important:</strong> Failure to respond may result in access restrictions or compliance review.</p>');
        }

        // SCARCITY (Exclusive) - Add limited availability language
        if (triggers.includes('scarcity')) {
            triggerAdditions.push('<p style="color: #7c2d12; font-size: 13px;"><strong>Limited availability</strong> - Only a few spots remaining.</p>');
        }

        // CURIOSITY (Intrigue) - Add teaser language
        if (triggers.includes('curiosity')) {
            triggerAdditions.push('<p style="font-style: italic; color: #4b5563; font-size: 13px;">Click to see the details that affect you directly...</p>');
        }

        // DUTY (Responsibility) - Add patient care obligation language
        if (triggers.includes('duty')) {
            triggerAdditions.push('<p style="color: #065f46; font-size: 13px;"><strong>Patient Care Reminder:</strong> Completing this helps ensure quality care for your patients.</p>');
        }

        // GUILT (Obligation) - Add responsibility language
        if (triggers.includes('guilt')) {
            triggerAdditions.push('<p style="color: #7c2d12; font-size: 13px;">Your prompt response helps prevent potential issues that could affect patient care or your colleagues.</p>');
        }

        // RECIPROCITY (Goodwill) - Add "we did something for you" language
        if (triggers.includes('reciprocity')) {
            triggerAdditions.push('<p style="background: #ecfdf5; padding: 8px 12px; border-radius: 4px; font-size: 13px;"><strong>Exclusive Benefit:</strong> This opportunity is being offered to you at no cost as a valued team member.</p>');
        }

        // SOCIAL PROOF (Peer Influence) - Add peer compliance language
        if (triggers.includes('social_proof')) {
            triggerAdditions.push('<p style="color: #4b5563; font-size: 13px;"><strong>95% of your colleagues</strong> in {{.Unit}} have already completed this requirement.</p>');
        }

        // Insert trigger additions before the signature if present, otherwise at the end
        if (triggerAdditions.length > 0) {
            const triggerBlock = '\n' + triggerAdditions.join('\n') + '\n';
            if (modified.includes('<div class="email-signature">')) {
                modified = modified.replace('<div class="email-signature">', triggerBlock + '<div class="email-signature">');
            } else {
                modified += triggerBlock;
            }
        }

        return modified;
    },

    /**
     * Generate complete email HTML document
     */
    generateEmailHtml(subject, body, options = {}) {
        const { senderName, senderEmail, platform, customLogo, customHeader, ctaColor } = options;
        const platformConfig = PLATFORMS[platform] || PLATFORMS.microsoft365;
        const buttonColor = ctaColor || platformConfig.color;

        // Build header section with optional custom branding
        let headerSection = '';
        if (customHeader) {
            headerSection = `<div class="custom-header-wrapper">${customHeader}</div>`;
        }

        let logoSection = '';
        if (customLogo) {
            logoSection = `<div class="custom-logo-wrapper">${customLogo}</div>`;
        }

        return `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${this.escapeHtml(subject)}</title>
    <style>
        body {
            font-family: ${platformConfig.font}, Arial, sans-serif;
            font-size: 14px;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        a {
            color: ${platformConfig.color};
        }
        .cta-button {
            display: inline-block;
            padding: 12px 24px;
            background: ${buttonColor};
            color: white !important;
            text-decoration: none;
            border-radius: 4px;
            font-weight: 500;
            margin: 16px 0;
        }
        .email-signature {
            margin-top: 24px;
            padding-top: 16px;
            border-top: 1px solid #e0e0e0;
            color: #666;
            font-size: 13px;
        }
        .logo-header {
            text-align: center;
            padding-bottom: 16px;
            margin-bottom: 16px;
            border-bottom: 1px solid #e0e0e0;
            color: ${platformConfig.color};
            font-size: 18px;
        }
        .custom-header-wrapper {
            margin-bottom: 20px;
        }
        .custom-header-wrapper img {
            max-width: 100%;
            height: auto;
            display: block;
        }
        .custom-logo-wrapper {
            margin-bottom: 16px;
            padding-bottom: 16px;
            border-bottom: 1px solid #e0e0e0;
        }
        .custom-logo-wrapper img {
            max-height: 50px;
            width: auto;
        }
        ul, ol {
            padding-left: 24px;
        }
        li {
            margin-bottom: 8px;
        }
    </style>
</head>
<body>
${headerSection}
${logoSection}
${body}
<!-- Tracking pixel placeholder -->
<img src="{{.TrackingURL}}" width="1" height="1" alt="" style="display:none;">
</body>
</html>`;
    },

    /**
     * Convert HTML to plain text
     */
    htmlToPlainText(html) {
        if (!html) return '';

        let text = html;

        // Replace common HTML elements
        text = text.replace(/<br\s*\/?>/gi, '\n');
        text = text.replace(/<\/p>/gi, '\n\n');
        text = text.replace(/<\/div>/gi, '\n');
        text = text.replace(/<\/li>/gi, '\n');
        text = text.replace(/<li>/gi, '  - ');
        text = text.replace(/<\/h[1-6]>/gi, '\n\n');

        // Handle links - convert to text with URL
        text = text.replace(/<a[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/gi, '$2 ($1)');

        // Handle buttons
        text = text.replace(/<a[^>]*class="[^"]*cta-button[^"]*"[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/gi, '\n[$2]: $1\n');

        // Remove remaining HTML tags
        text = text.replace(/<[^>]+>/g, '');

        // Decode HTML entities
        text = text.replace(/&nbsp;/g, ' ');
        text = text.replace(/&amp;/g, '&');
        text = text.replace(/&lt;/g, '<');
        text = text.replace(/&gt;/g, '>');
        text = text.replace(/&quot;/g, '"');

        // Clean up whitespace
        text = text.replace(/\n{3,}/g, '\n\n');
        text = text.trim();

        return text;
    },

    /**
     * Escape HTML special characters
     */
    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * Generate SMS message
     */
    generateSms(templateId, options = {}) {
        const {
            difficulty = 5,
            variables = {},
            role = 'bedside-rn',
            preserveGophish = false
        } = options;

        const template = TEMPLATES.sms[templateId];
        if (!template) {
            return { error: 'SMS template not found' };
        }

        // Apply role-based modifications
        const roleVariables = this.applyRoleModifications(variables, role);

        const tier = this.getDifficultyTier(difficulty);
        const message = this.substituteVariables(template.messages[tier], roleVariables, preserveGophish);

        return {
            name: template.name,
            difficulty: difficulty,
            difficultyTier: tier,
            triggers: template.triggers,
            bestFor: template.bestFor,
            ethicalNote: template.ethicalNote,
            message: message,
            characterCount: message.length,
            segmentCount: Math.ceil(message.length / 160)
        };
    },

    /**
     * Generate landing page HTML
     */
    generateLandingPage(templateId, options = {}) {
        const {
            variables = {},
            preserveGophish = false
        } = options;

        const template = TEMPLATES.landingPages[templateId];
        if (!template) {
            return { error: 'Landing page template not found' };
        }

        const html = this.substituteVariables(template.html, variables, preserveGophish);

        return {
            name: template.name,
            difficulty: template.difficulty,
            description: template.description,
            html: html
        };
    },

    /**
     * Generate credential capture page HTML
     */
    generateCredentialPage(templateId, options = {}) {
        const {
            variables = {},
            preserveGophish = false
        } = options;

        const template = TEMPLATES.credentialCapture[templateId];
        if (!template) {
            return { error: 'Credential capture template not found' };
        }

        const html = this.substituteVariables(template.html, variables, preserveGophish);

        return {
            name: template.name,
            difficulty: template.difficulty,
            description: template.description,
            html: html
        };
    },

    /**
     * Get all templates for a category
     */
    getTemplatesForCategory(type, category) {
        if (type === 'email' && TEMPLATES.email[category]) {
            return Object.entries(TEMPLATES.email[category].templates).map(([id, template]) => ({
                id,
                name: template.name,
                difficulty: template.difficulty,
                triggers: template.triggers
            }));
        }

        if (type === 'sms') {
            return Object.entries(TEMPLATES.sms).map(([id, template]) => ({
                id,
                name: template.name,
                difficulty: template.difficulty,
                triggers: template.triggers
            }));
        }

        if (type === 'landing') {
            return Object.entries(TEMPLATES.landingPages).map(([id, template]) => ({
                id,
                name: template.name,
                difficulty: template.difficulty,
                description: template.description
            }));
        }

        if (type === 'credential') {
            return Object.entries(TEMPLATES.credentialCapture).map(([id, template]) => ({
                id,
                name: template.name,
                difficulty: template.difficulty,
                description: template.description
            }));
        }

        return [];
    },

    /**
     * Get all categories for a template type
     */
    getCategories(type) {
        if (type === 'email') {
            return Object.entries(TEMPLATES.email).map(([id, category]) => ({
                id,
                name: category.name,
                icon: category.icon,
                templateCount: Object.keys(category.templates).length
            }));
        }

        // SMS and Landing pages don't have categories
        return [];
    },

    /**
     * Calculate template metadata
     */
    getTemplateMetadata(type, category, templateId) {
        let template;

        if (type === 'email') {
            template = TEMPLATES.email[category]?.templates[templateId];
        } else if (type === 'sms') {
            template = TEMPLATES.sms[templateId];
        } else if (type === 'landing') {
            template = TEMPLATES.landingPages[templateId];
        } else if (type === 'credential') {
            template = TEMPLATES.credentialCapture[templateId];
        }

        if (!template) return null;

        return {
            name: template.name,
            difficulty: template.difficulty,
            difficultyLabel: DIFFICULTY_LABELS[template.difficulty] || 'Unknown',
            triggers: template.triggers || [],
            bestFor: template.bestFor || [],
            ethicalNote: template.ethicalNote || ''
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Generator;
}
