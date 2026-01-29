/**
 * Nursing Phishing Template Generator
 * Education Module
 *
 * Handles educational content, red flag annotations, and micro-learning materials
 */

const Education = {
    /**
     * Red flag indicators by category
     */
    redFlags: {
        sender: {
            title: 'Suspicious Sender',
            icon: 'mail-warning',
            indicators: [
                'Email address doesn\'t match the organization\'s domain',
                'Display name doesn\'t match email address',
                'Sender you don\'t recognize claiming to be from a known department',
                'External sender pretending to be internal'
            ]
        },
        urgency: {
            title: 'Artificial Urgency',
            icon: 'clock',
            indicators: [
                'Threats of account suspension or access loss',
                'Extremely short deadlines ("within 24 hours")',
                'Words like "URGENT", "IMMEDIATE", "ACT NOW"',
                'Pressure to act before thinking'
            ]
        },
        links: {
            title: 'Suspicious Links',
            icon: 'link-2',
            indicators: [
                'URL doesn\'t match the claimed organization',
                'Misspelled domain names (micros0ft.com)',
                'Suspicious subdomains (login.hospital.fake-site.com)',
                'Shortened URLs hiding the true destination'
            ]
        },
        grammar: {
            title: 'Poor Grammar/Spelling',
            icon: 'pencil',
            indicators: [
                'Obvious spelling mistakes',
                'Awkward phrasing or grammar',
                'Inconsistent formatting',
                'Missing or incorrect punctuation'
            ]
        },
        request: {
            title: 'Unusual Request',
            icon: 'help-circle',
            indicators: [
                'Asking for login credentials via email',
                'Request to bypass normal procedures',
                'Asking for sensitive information',
                'Request that doesn\'t follow standard workflow'
            ]
        },
        generic: {
            title: 'Generic Greeting',
            icon: 'user',
            indicators: [
                '"Dear Customer" or "Dear User" instead of your name',
                'No personalization when it should be personalized',
                'Vague references to "your account"'
            ]
        },
        threats: {
            title: 'Fear/Threat Tactics',
            icon: 'alert-triangle',
            indicators: [
                'Threats of disciplinary action',
                'Claims of security breaches',
                'Warnings about HIPAA violations',
                'Threats to your nursing license'
            ]
        },
        rewards: {
            title: 'Too Good to Be True',
            icon: 'gift',
            indicators: [
                'Unexpected bonus or reward offers',
                'Free gift cards or prizes',
                'Unusually high shift bonuses',
                'Offers that seem unrealistic'
            ]
        }
    },

    /**
     * Trigger-specific educational content
     */
    triggerEducation: {
        authority: {
            title: 'Authority Trigger',
            description: 'This email exploited your respect for authority figures.',
            explanation: 'Phishing emails often impersonate executives, government agencies, or official departments to make you comply without questioning.',
            tips: [
                'Verify requests from authority figures through official channels',
                'Call the person directly using a known number, not one from the email',
                'Remember: legitimate authorities rarely pressure for immediate action via email',
                'Your IT department will never ask for your password via email'
            ]
        },
        urgency: {
            title: 'Urgency Trigger',
            description: 'This email used time pressure to bypass your critical thinking.',
            explanation: 'Creating artificial deadlines prevents you from carefully analyzing the request. Attackers want you to act before you think.',
            tips: [
                'Take a breath before clicking - legitimate requests can wait a few minutes',
                'Real emergencies are communicated through multiple channels',
                'If truly urgent, verify through a phone call',
                'The IT help desk is available if you\'re unsure'
            ]
        },
        fear: {
            title: 'Fear Trigger',
            description: 'This email tried to scare you into action.',
            explanation: 'Fear of losing access, facing discipline, or harming patients can override careful judgment. Attackers exploit these anxieties.',
            tips: [
                'Legitimate security alerts don\'t threaten immediate consequences',
                'Your license and job are protected - verify before acting',
                'Report suspicious messages rather than responding to them',
                'When frightened, that\'s when to slow down most'
            ]
        },
        scarcity: {
            title: 'Scarcity Trigger',
            description: 'This email used "limited availability" to pressure you.',
            explanation: 'Fear of missing out (FOMO) can make attractive offers seem more urgent than they are. Attackers create false scarcity.',
            tips: [
                'Real opportunities don\'t disappear in minutes',
                'Verify bonus shift offers through official scheduling systems',
                'If it seems too good to be true, verify independently',
                'Legitimate offers can be confirmed before acting'
            ]
        },
        curiosity: {
            title: 'Curiosity Trigger',
            description: 'This email exploited your natural curiosity.',
            explanation: 'Vague subject lines or references to information about you ("someone viewed your profile") are designed to make you click.',
            tips: [
                'Don\'t click to satisfy curiosity about unknown content',
                'If you need to know something, access it directly through official systems',
                'Hover over links to see where they really go',
                'When in doubt, ask IT before clicking'
            ]
        }
    },

    /**
     * Response-specific educational content
     */
    responseEducation: {
        clicked: {
            title: 'You Clicked a Link',
            severity: 'medium',
            message: 'You clicked on a simulated phishing link. In a real attack, this could have taken you to a malicious website.',
            consequences: [
                'Malicious sites can install malware on your device',
                'You might be prompted to enter credentials on a fake login page',
                'Your device could become compromised'
            ],
            nextSteps: [
                'In a real incident, report to IT Security immediately',
                'Don\'t enter any information if you realize you\'ve clicked a bad link',
                'Review the red flags you missed to improve detection'
            ]
        },
        credentials: {
            title: 'You Submitted Credentials',
            severity: 'high',
            message: 'You entered login information on a simulated phishing page. This is the most dangerous action in a phishing attack.',
            consequences: [
                'Attackers would now have your username and password',
                'They could access patient records in your name',
                'Your account could be used to send phishing emails to colleagues',
                'This could lead to a data breach affecting patients'
            ],
            nextSteps: [
                'In a real incident, change your password IMMEDIATELY',
                'Report to IT Security without delay',
                'Monitor your accounts for suspicious activity',
                'Never reuse passwords across systems'
            ]
        },
        reported: {
            title: 'Great Job! You Reported This Email',
            severity: 'positive',
            message: 'You correctly identified this as suspicious and reported it. This is exactly the right response!',
            benefits: [
                'Reporting helps protect your colleagues',
                'IT Security can block similar attacks',
                'You\'ve strengthened our human firewall',
                'Early reporting can prevent data breaches'
            ],
            keepItUp: [
                'Continue to trust your instincts',
                'Remember: when in doubt, report it',
                'Help colleagues who might not recognize threats',
                'You\'re an important part of our security team'
            ]
        }
    },

    /**
     * Generate red flag annotations for a template
     */
    generateRedFlags(template, difficulty) {
        const flags = [];

        // Always include sender-related flags
        if (difficulty <= 5) {
            flags.push({
                ...this.redFlags.sender,
                specific: 'The sender email address is not from an official hospital domain'
            });
        }

        // Add trigger-specific flags
        if (template.triggers) {
            template.triggers.forEach(trigger => {
                if (trigger === 'urgency') {
                    flags.push({
                        ...this.redFlags.urgency,
                        specific: 'Notice the pressure to act quickly with tight deadlines'
                    });
                }
                if (trigger === 'fear') {
                    flags.push({
                        ...this.redFlags.threats,
                        specific: 'The email uses threats of negative consequences to pressure you'
                    });
                }
                if (trigger === 'authority') {
                    flags.push({
                        ...this.redFlags.request,
                        specific: 'The request bypasses normal verification procedures'
                    });
                }
                if (trigger === 'scarcity') {
                    flags.push({
                        ...this.redFlags.rewards,
                        specific: 'The offer creates artificial scarcity to pressure quick action'
                    });
                }
            });
        }

        // Add difficulty-based flags
        if (difficulty <= 3) {
            flags.push({
                ...this.redFlags.grammar,
                specific: 'Multiple spelling and grammar errors indicate this isn\'t a legitimate corporate email'
            });
            flags.push({
                ...this.redFlags.generic,
                specific: 'Generic greeting instead of your actual name'
            });
        }

        // Always include link warning
        flags.push({
            ...this.redFlags.links,
            specific: 'Hover over the link - the URL doesn\'t match the claimed organization'
        });

        return flags;
    },

    /**
     * Generate micro-learning content
     */
    generateMicroLearning(template, userAction) {
        const content = {
            title: '',
            duration: '60 seconds',
            sections: []
        };

        // Get trigger education
        const triggerContent = [];
        if (template.triggers) {
            template.triggers.forEach(trigger => {
                if (this.triggerEducation[trigger]) {
                    triggerContent.push(this.triggerEducation[trigger]);
                }
            });
        }

        // Get response education
        const responseContent = this.responseEducation[userAction] || this.responseEducation.clicked;

        content.title = responseContent.title;
        content.sections.push({
            type: 'response',
            content: responseContent
        });

        if (triggerContent.length > 0) {
            content.sections.push({
                type: 'triggers',
                title: 'Why This Email Was Convincing',
                content: triggerContent
            });
        }

        content.sections.push({
            type: 'tips',
            title: 'How to Protect Yourself',
            content: this.getGeneralTips()
        });

        return content;
    },

    /**
     * Get general phishing protection tips
     */
    getGeneralTips() {
        return [
            {
                title: 'Verify Before Clicking',
                tip: 'Hover over links to see the actual URL. If it doesn\'t match the claimed sender, don\'t click.'
            },
            {
                title: 'Check the Sender',
                tip: 'Look carefully at the email address, not just the display name. Official emails come from official domains.'
            },
            {
                title: 'When in Doubt, Report',
                tip: 'Use the "Report Phish" button in Outlook. It\'s better to report a legitimate email than to click a malicious one.'
            },
            {
                title: 'Verify Through Official Channels',
                tip: 'If an email asks you to take action, verify by contacting the sender through official channels (phone, internal directory).'
            },
            {
                title: 'Slow Down',
                tip: 'Urgency is a red flag. Take a moment to evaluate before acting on any request.'
            }
        ];
    },

    /**
     * Generate the complete educational landing page
     */
    generateEducationalPage(template, userAction, variables = {}) {
        const redFlags = this.generateRedFlags(template, template.difficulty || 5);
        const microLearning = this.generateMicroLearning(template, userAction);
        const responseInfo = this.responseEducation[userAction] || this.responseEducation.clicked;

        const html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Security Awareness - Learning Moment</title>
    <style>
        * { box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #f8fafc;
            margin: 0;
            padding: 20px;
            line-height: 1.6;
            color: #1e293b;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
        }
        .card {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            margin-bottom: 20px;
            overflow: hidden;
        }
        .header {
            background: ${responseInfo.severity === 'positive' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' :
                responseInfo.severity === 'high' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' :
                    'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'};
            color: white;
            padding: 32px;
            text-align: center;
        }
        .header h1 {
            margin: 0 0 8px;
            font-size: 24px;
            font-weight: 600;
        }
        .header p {
            margin: 0;
            opacity: 0.95;
            font-size: 16px;
        }
        .content {
            padding: 24px;
        }
        .alert {
            background: ${responseInfo.severity === 'positive' ? '#d1fae5' : responseInfo.severity === 'high' ? '#fee2e2' : '#fef3c7'};
            border-left: 4px solid ${responseInfo.severity === 'positive' ? '#10b981' : responseInfo.severity === 'high' ? '#ef4444' : '#f59e0b'};
            padding: 16px;
            margin-bottom: 24px;
            border-radius: 0 8px 8px 0;
        }
        .alert p {
            margin: 0;
            color: ${responseInfo.severity === 'positive' ? '#065f46' : responseInfo.severity === 'high' ? '#991b1b' : '#92400e'};
        }
        h2 {
            color: #1e293b;
            font-size: 18px;
            margin: 24px 0 16px;
            padding-bottom: 8px;
            border-bottom: 2px solid #e2e8f0;
        }
        .red-flags {
            display: grid;
            gap: 12px;
        }
        .red-flag {
            display: flex;
            gap: 12px;
            padding: 16px;
            background: #fef2f2;
            border-radius: 8px;
            border-left: 4px solid #ef4444;
        }
        .red-flag-icon {
            font-size: 24px;
            flex-shrink: 0;
        }
        .red-flag-content h4 {
            margin: 0 0 4px;
            color: #991b1b;
            font-size: 14px;
        }
        .red-flag-content p {
            margin: 0;
            font-size: 14px;
            color: #1e293b;
        }
        .trigger-card {
            background: #eff6ff;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 12px;
        }
        .trigger-card h4 {
            margin: 0 0 8px;
            color: #1e40af;
        }
        .trigger-card p {
            margin: 0 0 12px;
            font-size: 14px;
        }
        .trigger-card ul {
            margin: 0;
            padding-left: 20px;
        }
        .trigger-card li {
            margin-bottom: 4px;
            font-size: 14px;
        }
        .tips-grid {
            display: grid;
            gap: 12px;
        }
        .tip {
            display: flex;
            gap: 12px;
            padding: 16px;
            background: #f0fdf4;
            border-radius: 8px;
        }
        .tip-number {
            width: 28px;
            height: 28px;
            background: #10b981;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            font-size: 14px;
            flex-shrink: 0;
        }
        .tip-content h4 {
            margin: 0 0 4px;
            font-size: 14px;
            color: #065f46;
        }
        .tip-content p {
            margin: 0;
            font-size: 14px;
            color: #1e293b;
        }
        .cta {
            text-align: center;
            padding: 24px;
            border-top: 1px solid #e2e8f0;
        }
        .cta p {
            color: #64748b;
            margin: 0 0 16px;
        }
        .btn {
            display: inline-block;
            background: #2563eb;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 500;
        }
        .btn:hover {
            background: #1d4ed8;
        }
        .footer {
            text-align: center;
            padding: 20px;
            color: #94a3b8;
            font-size: 13px;
        }
        .positive-message {
            background: #d1fae5;
            padding: 16px;
            border-radius: 8px;
            text-align: center;
            margin-bottom: 24px;
        }
        .positive-message h3 {
            color: #065f46;
            margin: 0 0 8px;
        }
        .positive-message p {
            color: #047857;
            margin: 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <div class="header">
                <h1>${microLearning.title}</h1>
                <p>${userAction === 'reported' ? 'You correctly identified this as a phishing attempt!' : 'This was a simulated phishing test - a learning opportunity'}</p>
            </div>
            <div class="content">
                <div class="alert">
                    <p>${responseInfo.message}</p>
                </div>

                ${userAction === 'reported' ? `
                <div class="positive-message">
                    <h3>You're Part of Our Human Firewall!</h3>
                    <p>By reporting suspicious emails, you help protect patients and colleagues from real attacks.</p>
                </div>
                ` : ''}

                <h2>Red Flags in This Email</h2>
                <div class="red-flags">
                    ${redFlags.map(flag => `
                    <div class="red-flag">
                        <span class="red-flag-icon">${flag.icon}</span>
                        <div class="red-flag-content">
                            <h4>${flag.title}</h4>
                            <p>${flag.specific}</p>
                        </div>
                    </div>
                    `).join('')}
                </div>

                ${microLearning.sections.find(s => s.type === 'triggers') ? `
                <h2>Why This Email Was Convincing</h2>
                ${microLearning.sections.find(s => s.type === 'triggers').content.map(trigger => `
                <div class="trigger-card">
                    <h4>${trigger.title}</h4>
                    <p>${trigger.description}</p>
                    <ul>
                        ${trigger.tips.slice(0, 2).map(tip => `<li>${tip}</li>`).join('')}
                    </ul>
                </div>
                `).join('')}
                ` : ''}

                <h2>Tips to Protect Yourself</h2>
                <div class="tips-grid">
                    ${this.getGeneralTips().slice(0, 4).map((tip, i) => `
                    <div class="tip">
                        <span class="tip-number">${i + 1}</span>
                        <div class="tip-content">
                            <h4>${tip.title}</h4>
                            <p>${tip.tip}</p>
                        </div>
                    </div>
                    `).join('')}
                </div>

                <div class="cta">
                    <p>Want to learn more about protecting yourself and our patients?</p>
                    <a href="#" class="btn">Take the 2-Minute Security Quiz</a>
                </div>
            </div>
        </div>
        <div class="footer">
            <p>This simulation is part of ${variables.Hospital || '{{.Hospital}}'}'s Security Awareness Program.<br>
            Questions? Contact the IT Security Team at ext. 4357</p>
        </div>
    </div>
</body>
</html>`;

        return html;
    },

    /**
     * Generate educational content JSON for export
     */
    exportEducationalContent(template, variables = {}) {
        return {
            redFlags: this.generateRedFlags(template, template.difficulty || 5),
            triggerEducation: template.triggers?.map(t => this.triggerEducation[t]).filter(Boolean) || [],
            generalTips: this.getGeneralTips(),
            responseContent: {
                clicked: this.responseEducation.clicked,
                credentials: this.responseEducation.credentials,
                reported: this.responseEducation.reported
            },
            landingPages: {
                clicked: this.generateEducationalPage(template, 'clicked', variables),
                credentials: this.generateEducationalPage(template, 'credentials', variables),
                reported: this.generateEducationalPage(template, 'reported', variables)
            }
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Education;
}
