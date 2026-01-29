/**
 * Nursing Phishing Template Generator
 * Export Module
 *
 * Handles exporting templates in various formats
 */

const Export = {
    /**
     * Export as raw HTML (for Proofpoint, WYSIWYG editors)
     * Variables are substituted with preview values
     */
    toRawHtml(generatedTemplate, variables = {}) {
        if (!generatedTemplate || !generatedTemplate.fullHtml) {
            return { error: 'No template to export' };
        }

        // Substitute all variables including Gophish ones
        let html = generatedTemplate.fullHtml;

        // Replace Gophish tracking pixel with empty pixel
        html = html.replace(/<img[^>]*\{\{\.TrackingURL\}\}[^>]*>/gi, '');

        // Replace {{.URL}} with a placeholder URL
        html = html.replace(/\{\{\.URL\}\}/g, '#');

        // Substitute other variables
        const allVars = { ...Generator.defaultVariables, ...variables };
        Object.entries(allVars).forEach(([key, value]) => {
            const regex = new RegExp(`\\{\\{\\.${key}\\}\\}`, 'g');
            html = html.replace(regex, value);
        });

        return {
            content: html,
            filename: `${this.sanitizeFilename(generatedTemplate.name)}_raw.html`,
            mimeType: 'text/html'
        };
    },

    /**
     * Export as Gophish-compatible HTML
     * Preserves {{.Variable}} syntax for Gophish
     */
    toGophish(generatedTemplate) {
        if (!generatedTemplate || !generatedTemplate.fullHtml) {
            return { error: 'No template to export' };
        }

        return {
            content: generatedTemplate.fullHtml,
            filename: `${this.sanitizeFilename(generatedTemplate.name)}_gophish.html`,
            mimeType: 'text/html'
        };
    },

    /**
     * Export as plain text email
     */
    toPlainText(generatedTemplate, variables = {}) {
        if (!generatedTemplate) {
            return { error: 'No template to export' };
        }

        let text = '';

        // Add subject line
        text += `Subject: ${generatedTemplate.subject}\n`;
        text += `From: ${generatedTemplate.senderName} <${generatedTemplate.senderEmail}>\n`;
        text += '\n---\n\n';

        // Add body
        text += generatedTemplate.plainText || Generator.htmlToPlainText(generatedTemplate.body);

        // Substitute variables
        const allVars = { ...Generator.defaultVariables, ...variables };
        Object.entries(allVars).forEach(([key, value]) => {
            const regex = new RegExp(`\\{\\{\\.${key}\\}\\}`, 'g');
            text = text.replace(regex, value);
        });

        return {
            content: text,
            filename: `${this.sanitizeFilename(generatedTemplate.name)}.txt`,
            mimeType: 'text/plain'
        };
    },

    /**
     * Export SMS as text
     */
    toSmsText(smsTemplate) {
        if (!smsTemplate || !smsTemplate.message) {
            return { error: 'No SMS template to export' };
        }

        let text = `SMS Template: ${smsTemplate.name}\n`;
        text += `Characters: ${smsTemplate.characterCount}/160\n`;
        text += `Segments: ${smsTemplate.segmentCount}\n`;
        text += '\n---\n\n';
        text += smsTemplate.message;

        return {
            content: text,
            filename: `${this.sanitizeFilename(smsTemplate.name)}_sms.txt`,
            mimeType: 'text/plain'
        };
    },

    /**
     * Export as JSON bundle (complete package)
     */
    toJsonBundle(generatedTemplate, options = {}) {
        if (!generatedTemplate) {
            return { error: 'No template to export' };
        }

        const {
            includeEducational = true,
            variables = {}
        } = options;

        const bundle = {
            exportedAt: new Date().toISOString(),
            generator: 'Nursing Phishing Template Generator',
            version: '1.0.0',
            template: {
                name: generatedTemplate.name,
                category: generatedTemplate.category,
                type: generatedTemplate.type || 'email',
                difficulty: generatedTemplate.difficulty,
                difficultyTier: generatedTemplate.difficultyTier,
                triggers: generatedTemplate.triggers,
                bestFor: generatedTemplate.bestFor,
                ethicalNote: generatedTemplate.ethicalNote
            },
            email: {
                subject: generatedTemplate.subject,
                senderName: generatedTemplate.senderName,
                senderEmail: generatedTemplate.senderEmail,
                bodyHtml: generatedTemplate.body,
                bodyText: generatedTemplate.plainText,
                fullHtml: generatedTemplate.fullHtml
            },
            variables: { ...Generator.defaultVariables, ...variables }
        };

        // Add educational content if requested
        if (includeEducational) {
            bundle.educational = Education.exportEducationalContent(generatedTemplate, variables);
        }

        // Add metadata for integration
        bundle.integration = {
            gophish: {
                html: generatedTemplate.fullHtml,
                subject: generatedTemplate.subject,
                envelope_sender: generatedTemplate.senderEmail,
                name: generatedTemplate.name
            }
        };

        return {
            content: JSON.stringify(bundle, null, 2),
            filename: `${this.sanitizeFilename(generatedTemplate.name)}_bundle.json`,
            mimeType: 'application/json'
        };
    },

    /**
     * Export landing page HTML
     */
    toLandingPageHtml(landingPage, variables = {}) {
        if (!landingPage || !landingPage.html) {
            return { error: 'No landing page to export' };
        }

        let html = landingPage.html;

        // Substitute variables
        const allVars = { ...Generator.defaultVariables, ...variables };
        Object.entries(allVars).forEach(([key, value]) => {
            const regex = new RegExp(`\\{\\{\\.${key}\\}\\}`, 'g');
            html = html.replace(regex, value);
        });

        return {
            content: html,
            filename: `${this.sanitizeFilename(landingPage.name)}_landing.html`,
            mimeType: 'text/html'
        };
    },

    /**
     * Export educational landing page
     */
    toEducationalHtml(template, userAction, variables = {}) {
        const html = Education.generateEducationalPage(template, userAction, variables);

        return {
            content: html,
            filename: `educational_${userAction}.html`,
            mimeType: 'text/html'
        };
    },

    /**
     * Download file to user's computer
     */
    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    },

    /**
     * Copy content to clipboard
     */
    async copyToClipboard(content) {
        try {
            await navigator.clipboard.writeText(content);
            return { success: true };
        } catch (err) {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = content;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();

            try {
                document.execCommand('copy');
                document.body.removeChild(textarea);
                return { success: true };
            } catch (e) {
                document.body.removeChild(textarea);
                return { success: false, error: 'Failed to copy to clipboard' };
            }
        }
    },

    /**
     * Sanitize filename for safe saving
     */
    sanitizeFilename(name) {
        if (!name) return 'template';
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_+|_+$/g, '')
            .substring(0, 50);
    },

    /**
     * Export all templates for a category as a bundle
     */
    exportCategoryBundle(category, options = {}) {
        const {
            difficulty = 5,
            variables = {},
            includeEducational = true
        } = options;

        const categoryData = TEMPLATES.email[category];
        if (!categoryData) {
            return { error: 'Category not found' };
        }

        const bundle = {
            exportedAt: new Date().toISOString(),
            generator: 'Nursing Phishing Template Generator',
            version: '1.0.0',
            category: {
                id: category,
                name: categoryData.name,
                icon: categoryData.icon
            },
            templates: []
        };

        // Generate all templates in the category
        Object.keys(categoryData.templates).forEach(templateId => {
            const generated = Generator.generateEmail(category, templateId, {
                difficulty,
                variables,
                preserveGophish: true
            });

            if (!generated.error) {
                bundle.templates.push({
                    id: templateId,
                    ...generated,
                    educational: includeEducational ?
                        Education.exportEducationalContent(generated, variables) : undefined
                });
            }
        });

        return {
            content: JSON.stringify(bundle, null, 2),
            filename: `${this.sanitizeFilename(categoryData.name)}_templates.json`,
            mimeType: 'application/json'
        };
    },

    /**
     * Export complete template library
     */
    exportFullLibrary(options = {}) {
        const {
            difficulty = 5,
            variables = {},
            includeEducational = false // Disabled by default to reduce size
        } = options;

        const library = {
            exportedAt: new Date().toISOString(),
            generator: 'Nursing Phishing Template Generator',
            version: '1.0.0',
            email: {},
            sms: {},
            landingPages: {}
        };

        // Export all email templates
        Object.keys(TEMPLATES.email).forEach(category => {
            library.email[category] = {
                name: TEMPLATES.email[category].name,
                templates: {}
            };

            Object.keys(TEMPLATES.email[category].templates).forEach(templateId => {
                library.email[category].templates[templateId] = Generator.generateEmail(
                    category,
                    templateId,
                    { difficulty, variables, preserveGophish: true }
                );
            });
        });

        // Export all SMS templates
        Object.keys(TEMPLATES.sms).forEach(templateId => {
            library.sms[templateId] = Generator.generateSms(templateId, {
                difficulty,
                variables,
                preserveGophish: true
            });
        });

        // Export all landing pages
        Object.keys(TEMPLATES.landingPages).forEach(templateId => {
            library.landingPages[templateId] = Generator.generateLandingPage(templateId, {
                variables,
                preserveGophish: true
            });
        });

        return {
            content: JSON.stringify(library, null, 2),
            filename: 'nursing_phishing_library.json',
            mimeType: 'application/json'
        };
    },

    /**
     * Generate export preview info
     */
    getExportInfo(generatedTemplate) {
        if (!generatedTemplate) return null;

        return {
            name: generatedTemplate.name,
            category: generatedTemplate.category,
            difficulty: generatedTemplate.difficulty,
            formats: [
                {
                    id: 'raw',
                    name: 'Raw HTML',
                    description: 'Clean HTML for Proofpoint and WYSIWYG editors',
                    extension: '.html'
                },
                {
                    id: 'gophish',
                    name: 'Gophish HTML',
                    description: 'HTML with {{.Variable}} syntax preserved',
                    extension: '.html'
                },
                {
                    id: 'text',
                    name: 'Plain Text',
                    description: 'Plain text version of the email',
                    extension: '.txt'
                },
                {
                    id: 'json',
                    name: 'JSON Bundle',
                    description: 'Complete package with metadata and educational content',
                    extension: '.json'
                }
            ]
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Export;
}
