# PhishRx

**Administer as needed for inbox immunity.**

A hyper-realistic, medical-specific phishing simulation engine designed to generate high-fidelity social engineering attacks for healthcare security awareness training. PhishRx creates contextually accurate lures based on actual hospital workflows—EHR alerts, shift requests, credential verifications, and compliance notices—to significantly improve threat detection rates for medical staff against ransomware and credential theft.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-Web-brightgreen.svg)
![Purpose](https://img.shields.io/badge/purpose-Security%20Training-orange.svg)

---

## Why PhishRx?

Generic phishing templates fail to prepare healthcare workers for the attacks they actually face. Medical staff encounter unique pressure points:

- **Clinical urgency** — Patient care creates time pressure that attackers exploit
- **Complex credentialing** — License renewals, certifications, and compliance deadlines
- **Multi-system workflows** — Epic, Cerner, UKG, Kronos, and dozens of healthcare platforms
- **High-value targets** — PHI access makes healthcare workers prime targets for ransomware

PhishRx generates simulations that mirror these real-world stress points, creating training scenarios that actually prepare staff for genuine threats.

---

## Features

### Template Categories

| Category | Description | Example Scenarios |
|----------|-------------|-------------------|
| **Scheduling** | UKG/Kronos shift management | Open shift bonuses, schedule changes, swap requests |
| **EHR Systems** | Epic, Cerner alerts | Password resets, session timeouts, chart access |
| **Compliance** | HIPAA, Joint Commission | Training deadlines, policy acknowledgments |
| **Licensure** | State board communications | License renewals, CE requirements, verification |
| **Financial** | Payroll, benefits | Direct deposit changes, W-2 access, reimbursements |
| **IT Support** | Help desk impersonation | Password expiry, MFA setup, security alerts |
| **Vendor** | Medical suppliers | Invoice approvals, contract renewals |
| **Patient Safety** | Clinical notifications | Incident reports, medication alerts |
| **Documentation** | Records management | Chart completion, attestation requests |

### Template Types

- **Email Templates** — Full HTML emails with dynamic variable substitution
- **Credential Capture Pages** — Realistic login portals (Epic, Cerner, Microsoft 365, Okta)
- **Landing Pages** — Educational content for post-click training
- **SMS/Smishing Templates** — Mobile-targeted social engineering

### Difficulty Scaling (1-10)

| Level | Classification | Characteristics |
|-------|---------------|-----------------|
| 1-3 | Easy | Obvious red flags, suspicious domains, poor grammar |
| 4-7 | Moderate | Plausible scenarios, minor inconsistencies |
| 8-10 | Spear Phishing | Highly targeted, uses real names/departments, sophisticated pretexts |

### Psychological Influence Tactics

Based on Robert Cialdini's principles of persuasion:

- **Authority** — Appeals to official sources, leadership, or regulatory bodies
- **Urgency** — Creates time pressure and immediate action requirements
- **Fear** — Warns of negative consequences (access loss, compliance violations)
- **Scarcity** — Implies limited availability (bonus shifts, training slots)
- **Curiosity** — Teases interesting or concerning information
- **Duty** — Appeals to professional responsibility and patient care
- **Guilt** — Creates sense of obligation to colleagues or patients
- **Reciprocity** — Offers something in exchange (CE credits, bonuses)
- **Social Proof** — References peer compliance ("95% of your unit completed this")

### Role-Based Targeting

Content dynamically adjusts based on target role:

- Bedside RN
- LPN/LVN
- Travel Nurse (includes agency-specific language)
- Nurse Manager (includes leadership context)
- Administrative Staff

### Platform Integration

Export formats compatible with:

- **Gophish** — Preserves `{{.Variable}}` syntax for campaign deployment
- **Proofpoint** — Clean HTML for WYSIWYG editors
- **Raw HTML** — Direct copy/paste into any platform
- **Plain Text** — For text-only email clients
- **JSON Bundle** — Complete metadata for programmatic use

---

## Quick Start

### Option 1: Open Directly

Simply open `index.html` in any modern web browser. No server required.

```bash
# Clone the repository
git clone https://github.com/Justincredible-tech/phishrx.git

# Navigate to the directory
cd phishrx

# Open in browser (macOS)
open index.html

# Open in browser (Windows)
start index.html

# Open in browser (Linux)
xdg-open index.html
```

### Option 2: Local Server

For development or if you need CORS support:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

---

## Usage

### 1. Select Template Type

Choose from Email, Credential Capture, Landing Page, or SMS tabs.

### 2. Configure Scenario

- **Category** — Select the scenario category (Scheduling, EHR, Compliance, etc.)
- **Template** — Choose a specific template within that category
- **Target Role** — Adjust content for the target's position
- **Difficulty** — Scale from obvious (1) to sophisticated (10)

### 3. Customize Variables

Replace placeholders with campaign-specific values:

| Variable | Description | Example |
|----------|-------------|---------|
| `{{.FirstName}}` | Target's first name | Sarah |
| `{{.LastName}}` | Target's last name | Johnson |
| `{{.Email}}` | Target's email | sarah.johnson@hospital.org |
| `{{.Hospital}}` | Healthcare organization | Memorial General Hospital |
| `{{.Unit}}` | Department/Unit | ICU |
| `{{.ManagerName}}` | Supervisor name | Jennifer Smith |
| `{{.LicenseState}}` | State of licensure | CA |
| `{{.URL}}` | Phishing link | (Gophish auto-populates) |

### 4. Apply Influence Tactics

Select psychological triggers to add to the template content. Each trigger adds contextual language that increases the template's persuasive power.

### 5. Preview and Export

- **Desktop Preview** — See how the email renders in a desktop client
- **Mobile Preview** — Check mobile rendering
- **Raw HTML** — View the source code

Export options:
- **Raw HTML** — Clean HTML with variables substituted
- **Gophish** — HTML with `{{.Variable}}` placeholders preserved
- **Plain Text** — Text-only version
- **JSON Bundle** — Complete template with metadata

---

## File Structure

```
phishrx/
├── index.html          # Main application interface
├── css/
│   └── styles.css      # Clinical security design system
├── js/
│   ├── app.js          # Main application logic
│   ├── templates.js    # Template definitions
│   ├── generator.js    # Variable substitution and scaling
│   ├── education.js    # Educational content module
│   └── export.js       # Export functionality
├── assets/
│   └── logos/          # Platform logo assets
└── README.md           # This file
```

---

## Template Development

### Adding New Email Templates

Templates are defined in `js/templates.js`. Each template includes three difficulty tiers:

```javascript
'template-id': {
    name: 'Template Display Name',
    difficulty: 6,  // Base difficulty (1-10)
    triggers: ['urgency', 'authority'],  // Primary psychological triggers
    bestFor: ['Bedside RN', 'LPN/LVN'],  // Recommended target roles
    ethicalNote: 'Usage guidance',
    platforms: ['epic', 'cerner'],
    subject: {
        high: 'Subject for difficulty 8-10',
        medium: 'Subject for difficulty 4-7',
        low: 'Subject for difficulty 1-3'
    },
    sender: {
        high: { name: 'Realistic Name', email: 'realistic@domain.org' },
        medium: { name: 'Plausible Name', email: 'plausible@domain.com' },
        low: { name: 'Obvious Name', email: 'suspicious@domain.example.net' }
    },
    body: {
        high: `<p>Sophisticated content...</p>`,
        medium: `<p>Moderate content...</p>`,
        low: `<p>Basic content...</p>`
    }
}
```

### Difficulty Scaling Guidelines

**Low (1-3):**
- Generic greetings ("Dear User")
- Suspicious sender domains (`.net`, `.example.com`)
- Vague references to systems/processes
- Missing or incorrect branding

**Medium (4-7):**
- Personalized greetings with first name
- Plausible but slightly off domains
- Correct platform references
- Minor inconsistencies a trained eye might catch

**High (8-10):**
- Full personalization (name, title, department)
- Realistic internal domains
- Accurate workflow references
- Contextually appropriate timing
- Matches actual system notifications

---

## Ethical Use Guidelines

### Authorized Use Only

PhishRx is designed exclusively for:

- **Security awareness training** — Educating healthcare staff about phishing threats
- **Penetration testing** — Authorized assessments with written approval
- **Red team exercises** — Contracted security evaluations
- **Research** — Academic study of healthcare-specific social engineering

### Requirements for Responsible Use

1. **Written authorization** from appropriate organizational leadership
2. **Coordination with HR/Legal** before any employee testing
3. **Immediate educational feedback** for users who interact with simulations
4. **No punitive action** based solely on simulation results
5. **Anonymized reporting** that doesn't single out individuals

### NIST Phish Scale Alignment

Templates are designed following [NIST Special Publication 800-177](https://csrc.nist.gov/publications/detail/sp/800-177/rev-1/final) guidelines for phishing simulation difficulty assessment.

---

## Browser Support

| Browser | Minimum Version |
|---------|-----------------|
| Chrome | 88+ |
| Firefox | 85+ |
| Safari | 14+ |
| Edge | 88+ |

---

## Contributing

Contributions are welcome. Please ensure any new templates:

1. Reflect realistic healthcare scenarios
2. Include all three difficulty tiers
3. Avoid content that could cause actual harm
4. Include appropriate ethical usage notes

---

## License

MIT License — See [LICENSE](LICENSE) for details.

---

## Disclaimer

This tool is provided for legitimate security testing and training purposes only. Users are responsible for ensuring they have proper authorization before conducting any phishing simulations. The authors assume no liability for misuse of this software.

---

## Acknowledgments

- NIST Phish Scale methodology
- Cialdini's principles of influence
- Healthcare security professionals who contributed scenario insights

---

**Built for defenders, by defenders.**
