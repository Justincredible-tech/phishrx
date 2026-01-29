/**
 * Nursing Phishing Template Generator
 * Template Data Module
 *
 * Contains all email, landing page, and SMS template definitions
 */

const TEMPLATES = {
    // ============================================
    // EMAIL TEMPLATES
    // ============================================
    email: {
        // ------------------------------------------
        // SCHEDULING CATEGORY
        // ------------------------------------------
        scheduling: {
            name: 'Scheduling',
            icon: 'calendar',
            templates: {
                'open-shift-bonus': {
                    name: 'UKG Coverage Needed',
                    difficulty: 6,
                    triggers: ['scarcity', 'urgency'],
                    bestFor: ['Bedside RN', 'LPN/LVN'],
                    ethicalNote: 'Common scenario - appropriate for all levels',
                    platforms: ['ukg', 'kronos'],
                    subject: {
                        high: 'Coverage Needed by {{.ShiftDate}} - {{.Unit}} | UKG Workforce Central',
                        medium: 'UKG Pro: Open Shift with Bonus - Response Needed',
                        low: 'Open Shift Available'
                    },
                    sender: {
                        high: { name: 'UKG Workforce Central', email: 'noreply@{{.Hospital}}.ukgworkforce.com' },
                        medium: { name: 'UKG Scheduling', email: 'scheduling@ukg-{{.Hospital}}.com' },
                        low: { name: 'Staffing System', email: 'shifts@hospital-staffing.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>UKG Workforce Central</strong></div>
<p>Hi {{.FirstName}},</p>
<p>Coverage is needed for an open shift in {{.Unit}}. This shift includes <strong>bonus pay</strong>.</p>
<p><strong>Shift Details:</strong></p>
<ul>
<li>Date: {{.ShiftDate}}</li>
<li>Time: 7:00 AM - 7:00 PM (12 hours)</li>
<li>Unit: {{.Unit}}</li>
<li>Rate: Time and a half + $100 bonus</li>
<li>Posted by: {{.ManagerName}}</li>
</ul>
<p>This shift is available on a first-come, first-served basis and will close when filled.</p>
<p><a href="{{.URL}}" class="cta-button">View & Accept Shift</a></p>
<p>If you cannot work this shift, no action is required.</p>
<div class="email-signature">
<p>UKG Workforce Central<br>{{.Hospital}}<br>
<small>You received this notification because you are eligible for this shift.</small></p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>An open shift with bonus pay needs coverage in {{.Unit}}.</p>
<p><strong>Date:</strong> {{.ShiftDate}}<br>
<strong>Bonus:</strong> Time and a half</p>
<p>Respond soon - this shift may fill quickly.</p>
<p><a href="{{.URL}}" class="cta-button">View Shift Details</a></p>
<p>UKG Scheduling</p>`,
                        low: `<p>An open shift is available with bonus pay.</p>
<p>Click below to view details:</p>
<p><a href="{{.URL}}" class="cta-button">View Shift</a></p>
<p>Staffing System</p>`
                    }
                },
                'schedule-change': {
                    name: 'UKG Schedule Change',
                    difficulty: 4,
                    triggers: ['urgency', 'fear'],
                    bestFor: ['Bedside RN', 'LPN/LVN', 'Travel Nurse'],
                    ethicalNote: 'Low manipulation - good for baseline testing',
                    platforms: ['ukg', 'kronos'],
                    subject: {
                        high: 'Shift Swap Request from {{.ColleagueName}} - Pending Approval',
                        medium: 'UKG Pro: Schedule Change - Confirmation Required',
                        low: 'Schedule Update - Please Confirm'
                    },
                    sender: {
                        high: { name: 'UKG Workforce Central', email: 'noreply@{{.Hospital}}.ukgworkforce.com' },
                        medium: { name: 'UKG Schedule System', email: 'schedule@ukg-{{.Hospital}}.com' },
                        low: { name: 'Scheduling System', email: 'schedule@scheduling-system.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>UKG Workforce Central</strong></div>
<p>Hi {{.FirstName}},</p>
<p>{{.ColleagueName}} has submitted a shift swap request that requires your approval.</p>
<p><strong>Swap Details:</strong></p>
<ul>
<li><strong>Your shift:</strong> {{.ShiftDate}}, 7:00 AM - 7:00 PM</li>
<li><strong>Their shift:</strong> {{.SwapDate}}, 7:00 PM - 7:00 AM</li>
<li><strong>Unit:</strong> {{.Unit}}</li>
</ul>
<p>Please review and respond within 48 hours. If no response is received, the request will expire.</p>
<p><a href="{{.URL}}" class="cta-button">Review Swap Request</a></p>
<div class="email-signature">
<p>UKG Workforce Central<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A schedule change requires your confirmation.</p>
<p>Please review and confirm within 24 hours to avoid conflicts.</p>
<p><a href="{{.URL}}" class="cta-button">Review Schedule</a></p>
<p>UKG Schedule System</p>`,
                        low: `<p>A schedule update requires your confirmation.</p>
<p><a href="{{.URL}}" class="cta-button">View Update</a></p>
<p>Scheduling System</p>`
                    }
                },
                'shift-swap-request': {
                    name: 'Shift Swap Request',
                    difficulty: 5,
                    triggers: ['curiosity', 'authority'],
                    bestFor: ['Bedside RN', 'LPN/LVN'],
                    ethicalNote: 'Peer-based scenario - tests trust in colleague communications',
                    platforms: ['kronos', 'shiftwizard'],
                    subject: {
                        high: 'Shift Swap Request from {{.ColleagueName}} - {{.ShiftDate}}',
                        medium: 'A colleague has requested to swap shifts with you',
                        low: 'Shift Swap Request Received'
                    },
                    sender: {
                        high: { name: '{{.Platform}} Scheduling', email: 'scheduling@{{.Hospital}}.org' },
                        medium: { name: 'ShiftSwap System', email: 'swaps@shift-system.com' },
                        low: { name: 'Scheduling Services', email: 'swaps@shift-services.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>{{.ColleagueName}} has submitted a shift swap request for your review:</p>
<p><strong>Your Shift:</strong> {{.ShiftDate}}, 7:00 AM - 7:00 PM ({{.Unit}})<br>
<strong>Their Shift:</strong> {{.SwapDate}}, 7:00 PM - 7:00 AM ({{.Unit}})</p>
<p>Please review this request in {{.Platform}} and accept or decline within 48 hours.</p>
<p><a href="{{.URL}}" class="cta-button">Review Swap Request</a></p>
<div class="email-signature">
<p>{{.Platform}} Workforce Management<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>You have received a shift swap request that requires your attention.</p>
<p>A colleague would like to trade shifts with you. Please log in to view details and respond.</p>
<p><a href="{{.URL}}" class="cta-button">View Swap Request</a></p>
<p>Scheduling System</p>`,
                        low: `<p>Hello,</p>
<p>A colleague has submitted a shift swap request. Please log in to view the details and respond.</p>
<p><a href="{{.URL}}" class="cta-button">View Request</a></p>
<p>Scheduling Services</p>`
                    }
                },
                'travel-nurse-credentials': {
                    name: 'Travel Nurse Credential Verification',
                    difficulty: 7,
                    triggers: ['fear', 'authority', 'urgency'],
                    bestFor: ['Travel Nurse'],
                    ethicalNote: 'Targets travel nurses specifically - use for role-targeted campaigns',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Credentialing Update Required - {{.Hospital}} Assignment',
                        medium: 'Travel Assignment: Documentation Expires Soon',
                        low: 'Credential Verification Request'
                    },
                    sender: {
                        high: { name: 'Credentialing Office', email: 'credentialing@{{.Hospital}}.org' },
                        medium: { name: 'Staff Credentialing', email: 'credentials@{{.Hospital}}-staffing.com' },
                        low: { name: 'Credentialing Services', email: 'verify@credentialing.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>Our records indicate that some of your credentialing documents will expire before the end of your current assignment at {{.Hospital}}.</p>
<p><strong>Documents Requiring Update:</strong></p>
<ul>
<li>BLS Certification - expires {{.ExpiryDate}}</li>
<li>{{.LicenseState}} License Verification - due for renewal</li>
</ul>
<p>Please upload current copies to maintain your assignment eligibility:</p>
<p><a href="{{.URL}}" class="cta-button">Update Credentials</a></p>
<div class="email-signature">
<p>Credentialing Office<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Some of your travel assignment documentation needs to be updated. Please log in to upload current credentials.</p>
<p><a href="{{.URL}}" class="cta-button">Update Documents</a></p>
<p>Staff Credentialing</p>`,
                        low: `<p>Hello,</p>
<p>Your credentialing documents require verification. Please log in to review and update your file.</p>
<p><a href="{{.URL}}" class="cta-button">Verify Credentials</a></p>
<p>Credentialing Services</p>`
                    }
                },
                'ukg-availability-notification': {
                    name: 'UKG Availability Conflict',
                    difficulty: 5,
                    triggers: ['authority', 'urgency'],
                    bestFor: ['Bedside RN', 'LPN/LVN'],
                    ethicalNote: 'Standard scheduling scenario',
                    platforms: ['ukg'],
                    subject: {
                        high: 'UKG Pro: Schedule Change - Availability Conflict Detected',
                        medium: 'Availability Update Required - Schedule Conflict',
                        low: 'Availability Update Needed'
                    },
                    sender: {
                        high: { name: 'UKG Pro Workforce', email: 'noreply@{{.Hospital}}.ukgworkforce.com' },
                        medium: { name: 'UKG Scheduling', email: 'availability@ukg-{{.Hospital}}.com' },
                        low: { name: 'Scheduling System', email: 'availability@schedule-system.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>UKG Pro</strong></div>
<p>Hi {{.FirstName}},</p>
<p>Your availability preferences in UKG conflict with an upcoming scheduled shift.</p>
<p><strong>Conflict Details:</strong></p>
<ul>
<li><strong>Scheduled:</strong> {{.ShiftDate}}, 7:00 AM - 7:00 PM</li>
<li><strong>Your Availability:</strong> Marked as unavailable</li>
<li><strong>Unit:</strong> {{.Unit}}</li>
</ul>
<p>Please update your availability or contact {{.ManagerName}} to resolve this conflict.</p>
<p><a href="{{.URL}}" class="cta-button">Update Availability</a></p>
<div class="email-signature">
<p>UKG Pro Workforce<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A scheduling conflict has been detected. Please update your availability.</p>
<p><a href="{{.URL}}" class="cta-button">Resolve Conflict</a></p>
<p>UKG Scheduling</p>`,
                        low: `<p>A schedule conflict needs your attention.</p>
<p><a href="{{.URL}}" class="cta-button">Update Availability</a></p>
<p>Scheduling System</p>`
                    }
                },
                'shiftwizard-coverage-request': {
                    name: 'ShiftWizard Coverage Request',
                    difficulty: 6,
                    triggers: ['urgency', 'reciprocity'],
                    bestFor: ['Bedside RN', 'LPN/LVN'],
                    ethicalNote: 'Peer request scenario - tests trust in system notifications',
                    platforms: ['shiftwizard'],
                    subject: {
                        high: 'ShiftWizard: {{.ColleagueName}} Needs Coverage - {{.ShiftDate}}',
                        medium: 'Coverage Request Pending - Response Needed',
                        low: 'Shift Coverage Request'
                    },
                    sender: {
                        high: { name: 'ShiftWizard', email: 'alerts@shiftwizard.{{.Hospital}}.org' },
                        medium: { name: 'ShiftWizard Alerts', email: 'coverage@shiftwizard-{{.Hospital}}.com' },
                        low: { name: 'Coverage System', email: 'coverage@shift-coverage.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>ShiftWizard</strong></div>
<p>Hi {{.FirstName}},</p>
<p>{{.ColleagueName}} is looking for someone to cover their shift and thought you might be available.</p>
<p><strong>Shift Needing Coverage:</strong></p>
<ul>
<li><strong>Date:</strong> {{.ShiftDate}}</li>
<li><strong>Time:</strong> 7:00 PM - 7:00 AM</li>
<li><strong>Unit:</strong> {{.Unit}}</li>
<li><strong>Posted by:</strong> {{.ColleagueName}}</li>
</ul>
<p>If you can help, please respond through ShiftWizard. {{.ColleagueName}} will really appreciate it!</p>
<p><a href="{{.URL}}" class="cta-button">View Coverage Request</a></p>
<div class="email-signature">
<p>ShiftWizard<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A colleague needs coverage for their shift. Can you help?</p>
<p><strong>Date:</strong> {{.ShiftDate}}<br>
<strong>Time:</strong> Evening shift</p>
<p><a href="{{.URL}}" class="cta-button">View Request</a></p>
<p>ShiftWizard Alerts</p>`,
                        low: `<p>Coverage is needed for an upcoming shift.</p>
<p><a href="{{.URL}}" class="cta-button">View Details</a></p>
<p>Coverage System</p>`
                    }
                }
            }
        },

        // ------------------------------------------
        // EHR CATEGORY
        // ------------------------------------------
        ehr: {
            name: 'EHR Systems',
            icon: 'activity',
            templates: {
                'epic-session-timeout': {
                    name: 'Epic In Basket - Security Notice',
                    difficulty: 6,
                    triggers: ['urgency', 'fear'],
                    bestFor: ['Bedside RN', 'LPN/LVN', 'Nurse Manager'],
                    ethicalNote: 'Common IT scenario - widely applicable',
                    platforms: ['epic'],
                    subject: {
                        high: 'In Basket Message - Security Notice Requires Attention',
                        medium: 'Epic: Security Alert - Account Verification Required',
                        low: 'Epic Security Notice'
                    },
                    sender: {
                        high: { name: 'Epic SystemMail', email: 'epic.systemmail@{{.Hospital}}.org' },
                        medium: { name: 'Epic Security', email: 'security@epic-{{.Hospital}}.com' },
                        low: { name: 'Epic Support', email: 'epic@hospital-ehr.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>Epic</strong></div>
<p>Hi {{.FirstName}},</p>
<p>You have a new security message in your In Basket that requires your attention.</p>
<p><strong>Message Type:</strong> Security Notice<br>
<strong>Priority:</strong> High<br>
<strong>Status:</strong> Unread</p>
<p>Our system detected an unusual login pattern associated with your account. To protect patient data, please verify your identity by logging in to your Provider Portal.</p>
<p><a href="{{.URL}}" class="cta-button">Log in to Provider Portal</a></p>
<p>If you did not attempt to access Epic from an unfamiliar location, please contact the IT Help Desk immediately at ext. 4357.</p>
<div class="email-signature">
<p>Epic SystemMail<br>{{.Hospital}}<br>
<small>This is an automated message. Do not reply to this email.</small></p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A security alert has been generated for your Epic account. Please log in to review and acknowledge this notification.</p>
<p><a href="{{.URL}}" class="cta-button">View Security Alert</a></p>
<p>This alert will remain in your In Basket until addressed.</p>
<p>Epic Security Team</p>`,
                        low: `<p>Hello,</p>
<p>A security notice requires your attention. Please log in to view the details.</p>
<p><a href="{{.URL}}" class="cta-button">View In Basket</a></p>
<p>Epic Support</p>`
                    }
                },
                'cerner-password-expiry': {
                    name: 'Cerner PowerChart - Password Reset',
                    difficulty: 5,
                    triggers: ['urgency', 'fear'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Standard IT scenario - good for awareness training',
                    platforms: ['cerner'],
                    subject: {
                        high: 'Cerner PowerChart - Password Reset Required',
                        medium: 'Cerner: Password Expires in 3 Days',
                        low: 'Password Reset Required'
                    },
                    sender: {
                        high: { name: 'Cerner Identity Management', email: 'identity-mgmt@cerner.{{.Hospital}}.org' },
                        medium: { name: 'Cerner Security', email: 'security@cerner-{{.Hospital}}.com' },
                        low: { name: 'Password Services', email: 'password@identity-services.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>Cerner Millennium</strong></div>
<p>Your Cerner password will expire in 3 days.</p>
<p>Click below to reset your password and maintain access to PowerChart.</p>
<p><a href="{{.URL}}" class="cta-button">Reset Password</a></p>
<p>Contact the Help Desk at ext. 4357 if you have questions.</p>
<div class="email-signature">
<p>Cerner Identity Management<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Your Cerner password is expiring soon.</p>
<p>Reset your password to avoid interruption to PowerChart access.</p>
<p><a href="{{.URL}}" class="cta-button">Reset Password</a></p>
<p>Cerner Security</p>`,
                        low: `<p>Password reset required for clinical system access.</p>
<p><a href="{{.URL}}" class="cta-button">Reset Password</a></p>
<p>Password Services</p>`
                    }
                },
                'chart-access-alert': {
                    name: 'Chart Access Alert',
                    difficulty: 7,
                    triggers: ['fear', 'authority'],
                    bestFor: ['Bedside RN', 'Nurse Manager'],
                    ethicalNote: 'Higher anxiety trigger - use for advanced testing only',
                    platforms: ['epic', 'cerner'],
                    subject: {
                        high: 'Medical Records Access Review - {{.PatientInitials}} Chart',
                        medium: 'ALERT: Unusual Chart Access Detected on Your Account',
                        low: 'Chart Access Verification Required'
                    },
                    sender: {
                        high: { name: 'Privacy Office', email: 'privacy@{{.Hospital}}.org' },
                        medium: { name: 'Compliance Alert', email: 'compliance@{{.Hospital}}-secure.com' },
                        low: { name: 'Compliance Services', email: 'compliance@audit-services.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>Our routine audit has flagged a chart access that requires verification. Your credentials were used to access a patient record that falls outside your typical care assignment pattern.</p>
<p><strong>Access Details:</strong></p>
<ul>
<li>Patient: {{.PatientInitials}}</li>
<li>Time: {{.AccessTime}}</li>
<li>Workstation: {{.Workstation}}</li>
</ul>
<p>This is likely a routine inquiry, but we need to verify this access was appropriate and work-related.</p>
<p><a href="{{.URL}}" class="cta-button">Verify This Access</a></p>
<div class="email-signature">
<p>Privacy & Compliance Office<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Unusual activity has been detected on your EHR account. A chart was accessed that may not be within your normal patient assignment.</p>
<p>Please verify this was you:</p>
<p><a href="{{.URL}}" class="cta-button">Verify Access</a></p>
<p>Compliance Department</p>`,
                        low: `<p>Hello,</p>
<p>A chart access on your account has been flagged for verification. Please log in to confirm this access was authorized.</p>
<p><a href="{{.URL}}" class="cta-button">Verify Access</a></p>
<p>Compliance Services</p>`
                    }
                },
                'epic-in-basket-lab-results': {
                    name: 'Epic In Basket - Lab Results',
                    difficulty: 7,
                    triggers: ['duty', 'urgency'],
                    bestFor: ['Bedside RN', 'LPN/LVN'],
                    ethicalNote: 'Clinical workflow scenario - tests duty response',
                    platforms: ['epic'],
                    subject: {
                        high: 'In Basket Message - Lab Results Available',
                        medium: 'Epic: New Lab Results Require Review',
                        low: 'Lab Results - Please Review'
                    },
                    sender: {
                        high: { name: 'Epic SystemMail', email: 'epicmail@{{.Hospital}}.org' },
                        medium: { name: 'Epic Lab Results', email: 'labs@epic-{{.Hospital}}.com' },
                        low: { name: 'Lab Results', email: 'labs@hospital-results.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>Epic</strong></div>
<p>New lab results are available for your review.</p>
<p><strong>Patient:</strong> {{.PatientInitials}}<br>
<strong>Result Type:</strong> CBC with Differential<br>
<strong>Status:</strong> Critical value - requires acknowledgment</p>
<p>Log in to your Provider Portal to view results and document acknowledgment.</p>
<p><a href="{{.URL}}" class="cta-button">View Results Inbox</a></p>
<div class="email-signature">
<p>Epic SystemMail<br>{{.Hospital}}<br>
<small>This is an automated notification from Epic.</small></p>
</div>`,
                        medium: `<p>Lab results are available that require your review.</p>
<p>Please log in to view and acknowledge the results.</p>
<p><a href="{{.URL}}" class="cta-button">View Lab Results</a></p>
<p>Epic Lab Notifications</p>`,
                        low: `<p>New lab results require your review.</p>
<p><a href="{{.URL}}" class="cta-button">View Results</a></p>
<p>Lab Results</p>`
                    }
                },
                'epic-patient-event-notification': {
                    name: 'Epic Patient Event Notification',
                    difficulty: 8,
                    triggers: ['duty', 'fear', 'urgency'],
                    bestFor: ['Bedside RN', 'Nurse Manager'],
                    ethicalNote: 'Clinical event trigger - high anxiety, use thoughtfully',
                    platforms: ['epic'],
                    subject: {
                        high: 'Patient Event Notification - {{.Unit}}',
                        medium: 'Epic Alert: Patient Event Requires Attention',
                        low: 'Patient Event Alert'
                    },
                    sender: {
                        high: { name: 'Epic Alerts', email: 'epic.alerts@{{.Hospital}}.org' },
                        medium: { name: 'Epic Clinical Alerts', email: 'alerts@epic-{{.Hospital}}.com' },
                        low: { name: 'Clinical Alerts', email: 'alerts@clinical-system.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>Epic</strong></div>
<p>A patient event notification has been generated that requires your attention.</p>
<p><strong>Unit:</strong> {{.Unit}}<br>
<strong>Event Type:</strong> Clinical Alert<br>
<strong>Priority:</strong> High<br>
<strong>Time:</strong> {{.AccessTime}}</p>
<p>Please review this event in your In Basket and take appropriate action.</p>
<p><a href="{{.URL}}" class="cta-button">View Patient Event</a></p>
<p>If this event requires immediate escalation, contact the Charge Nurse or Supervisor on duty.</p>
<div class="email-signature">
<p>Epic Clinical Alerts<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>A patient event in {{.Unit}} requires your attention.</p>
<p>Please log in to review the event details.</p>
<p><a href="{{.URL}}" class="cta-button">View Event</a></p>
<p>Epic Clinical Alerts</p>`,
                        low: `<p>A patient event notification is pending your review.</p>
<p><a href="{{.URL}}" class="cta-button">View Alert</a></p>
<p>Clinical Alerts</p>`
                    }
                }
            }
        },

        // ------------------------------------------
        // COMPLIANCE CATEGORY
        // ------------------------------------------
        compliance: {
            name: 'Compliance',
            icon: 'clipboard-check',
            templates: {
                'hipaa-policy': {
                    name: 'New HIPAA Policy Review',
                    difficulty: 7,
                    triggers: ['authority', 'fear'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Authority-based - effective but use judiciously',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Updated HIPAA Privacy Policy - Acknowledgment Required by {{.Deadline}}',
                        medium: 'IMPORTANT: New HIPAA Policy Changes - Review Required',
                        low: 'Policy Update - Acknowledgment Required'
                    },
                    sender: {
                        high: { name: 'Compliance Department', email: 'compliance@{{.Hospital}}.org' },
                        medium: { name: 'Policy Updates', email: 'policy@{{.Hospital}}-compliance.com' },
                        low: { name: 'Policy Administration', email: 'policy@compliance-center.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>The Office of Civil Rights has issued updated guidance on HIPAA Privacy Rule requirements, effective {{.EffectiveDate}}. In response, {{.Hospital}} has updated our Privacy Policy and related procedures.</p>
<p>As a member of the workforce with access to protected health information, you are required to:</p>
<ol>
<li>Review the updated policy document</li>
<li>Complete the acknowledgment form</li>
<li>Submit by {{.Deadline}}</li>
</ol>
<p><a href="{{.URL}}" class="cta-button">Review Policy & Acknowledge</a></p>
<p>Failure to complete this requirement may result in temporary suspension of EHR access.</p>
<div class="email-signature">
<p>Compliance Department<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Important changes have been made to our HIPAA policies that require your immediate review and acknowledgment.</p>
<p>Please complete this requirement as soon as possible:</p>
<p><a href="{{.URL}}" class="cta-button">Review & Sign Policy</a></p>
<p>Compliance Team</p>`,
                        low: `<p>Hello,</p>
<p>Updated privacy policies require your review and acknowledgment. Please log in to complete this compliance requirement.</p>
<p><a href="{{.URL}}" class="cta-button">Review & Acknowledge</a></p>
<p>Policy Administration</p>`
                    }
                },
                'mandatory-training': {
                    name: 'HealthStream Training Assignment',
                    difficulty: 5,
                    triggers: ['authority', 'urgency'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Common scenario - low emotional manipulation',
                    platforms: ['healthstream', 'relias'],
                    subject: {
                        high: 'HealthStream Training Assignment - Due {{.Deadline}}',
                        medium: 'REMINDER: Training Due {{.Deadline}} - Supervisor Notified',
                        low: 'Training Assignment Due'
                    },
                    sender: {
                        high: { name: 'HealthStream', email: 'healthstream@{{.Hospital}}.org' },
                        medium: { name: 'Training System', email: 'training@healthstream-{{.Hospital}}.com' },
                        low: { name: 'Training Services', email: 'training@learning-portal.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>HealthStream Learning Center</strong></div>
<p>Hi {{.FirstName}},</p>
<p>You have mandatory training assignments due by <strong>{{.Deadline}}</strong>.</p>
<p><strong>Assigned Courses:</strong></p>
<ul>
<li>Annual HIPAA Privacy & Security (45 min) - <span style="color: #dc2626;">Due {{.Deadline}}</span></li>
<li>Infection Prevention Update (30 min) - <span style="color: #dc2626;">Due {{.Deadline}}</span></li>
<li>Workplace Violence Prevention (20 min) - <span style="color: #dc2626;">Due {{.Deadline}}</span></li>
</ul>
<p>Your supervisor ({{.ManagerName}}) will be notified of incomplete training after the deadline.</p>
<p><a href="{{.URL}}" class="cta-button">Click to Begin Training</a></p>
<div class="email-signature">
<p>HealthStream Learning Center<br>{{.Hospital}}<br>
<small>Estimated completion time: 95 minutes</small></p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>This is your second reminder. Training is due by {{.Deadline}}.</p>
<p>Your supervisor has been notified of incomplete assignments.</p>
<p><a href="{{.URL}}" class="cta-button">Complete Training Now</a></p>
<p>Training Department</p>`,
                        low: `<p>Training assignments require completion.</p>
<p><a href="{{.URL}}" class="cta-button">View Assignments</a></p>
<p>Training Services</p>`
                    }
                },
                'annual-attestation': {
                    name: 'Annual Attestation Required',
                    difficulty: 6,
                    triggers: ['authority'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Routine compliance scenario',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Annual Code of Conduct Attestation - {{.Year}}',
                        medium: 'Required: Annual Compliance Attestation Due Soon',
                        low: 'Annual Attestation - Please Complete'
                    },
                    sender: {
                        high: { name: 'Human Resources', email: 'hr@{{.Hospital}}.org' },
                        medium: { name: 'Compliance', email: 'attestation@{{.Hospital}}-hr.com' },
                        low: { name: 'HR Services', email: 'hr@attestation-services.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>As part of our annual compliance cycle, all employees are required to review and attest to the {{.Hospital}} Code of Conduct and related policies.</p>
<p>Please complete your {{.Year}} attestation by {{.Deadline}}:</p>
<p><a href="{{.URL}}" class="cta-button">Complete Attestation</a></p>
<p>This typically takes 10-15 minutes to complete.</p>
<div class="email-signature">
<p>Human Resources Department<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Your annual attestation is due soon. Please complete the required acknowledgments before the deadline.</p>
<p><a href="{{.URL}}" class="cta-button">Start Attestation</a></p>
<p>HR Compliance</p>`,
                        low: `<p>Hello,</p>
<p>Your annual attestation is due. Please log in to review and complete the required acknowledgments.</p>
<p><a href="{{.URL}}" class="cta-button">Complete Attestation</a></p>
<p>HR Services</p>`
                    }
                },
                'performance-evaluation': {
                    name: 'Performance Evaluation Notice',
                    difficulty: 7,
                    triggers: ['fear', 'authority'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Authority-based scenario with moderate anxiety',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Annual Performance Evaluation - Self-Assessment Due {{.Deadline}}',
                        medium: 'Performance Review: Complete Your Self-Assessment',
                        low: 'Performance Review Process - Action Required'
                    },
                    sender: {
                        high: { name: 'Human Resources', email: 'hr@{{.Hospital}}.org' },
                        medium: { name: 'Performance Management', email: 'reviews@{{.Hospital}}-hr.com' },
                        low: { name: 'HR Performance', email: 'reviews@hr-performance.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>It's time for your annual performance evaluation. As the first step, please complete your self-assessment by {{.Deadline}}.</p>
<p>Your self-assessment helps your manager understand your perspective on your achievements and professional development goals.</p>
<p><strong>Process:</strong></p>
<ol>
<li>Complete self-assessment (15-20 minutes)</li>
<li>Your manager will add their evaluation</li>
<li>Schedule discussion meeting</li>
</ol>
<p><a href="{{.URL}}" class="cta-button">Begin Self-Assessment</a></p>
<div class="email-signature">
<p>Human Resources<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Your annual performance review process has begun. Please complete the self-assessment portion as soon as possible.</p>
<p><a href="{{.URL}}" class="cta-button">Complete Self-Assessment</a></p>
<p>Performance Management</p>`,
                        low: `<p>Hello,</p>
<p>The annual performance review process is now open. Please log in to complete your self-assessment.</p>
<p><a href="{{.URL}}" class="cta-button">Start Review</a></p>
<p>HR Performance</p>`
                    }
                }
            }
        },

        // ------------------------------------------
        // LICENSURE CATEGORY
        // ------------------------------------------
        licensure: {
            name: 'Licensure',
            icon: 'scroll-text',
            templates: {
                'license-renewal': {
                    name: 'State Board License Renewal',
                    difficulty: 8,
                    triggers: ['fear', 'authority'],
                    bestFor: ['Bedside RN', 'LPN/LVN', 'Travel Nurse'],
                    ethicalNote: 'High anxiety trigger - reserve for advanced testing',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'RN License Renewal - Action Required by {{.ExpiryDate}}',
                        medium: '{{.LicenseState}} BON: License Renewal Deadline Approaching',
                        low: 'License Renewal Notice'
                    },
                    sender: {
                        high: { name: '{{.LicenseState}} Board of Nursing', email: 'renewals@{{.LicenseState}}.nursing.gov' },
                        medium: { name: 'State Board Renewals', email: 'renewal@nursing-{{.LicenseState}}.com' },
                        low: { name: 'License Services', email: 'renewal@license-services.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}} {{.LastName}}, RN,</p>
<p>This notice is being sent approximately 45 days before your license expiration date as required by {{.LicenseState}} statute.</p>
<p>Your {{.LicenseState}} registered nursing license expires on <strong>{{.ExpiryDate}}</strong>.</p>
<p><strong>To complete your renewal, you must:</strong></p>
<ol>
<li>Verify completion of required CE hours</li>
<li>Submit renewal fee ($150)</li>
<li>Attest to continued competency</li>
</ol>
<p>Practicing on an expired license is a violation of the Nurse Practice Act and may result in disciplinary action.</p>
<p><a href="{{.URL}}" class="cta-button">Complete Online Renewal</a></p>
<div class="email-signature">
<p>{{.LicenseState}} Board of Nursing<br>Division of Licensing<br>
<small>This is an official notification. Please do not reply to this email.</small></p>
</div>`,
                        medium: `<p>Dear {{.FirstName}},</p>
<p>Your nursing license renewal deadline is approaching. Please complete your renewal to avoid lapse in licensure.</p>
<p>Renewal deadline: {{.ExpiryDate}}</p>
<p><a href="{{.URL}}" class="cta-button">Renew Now</a></p>
<p>{{.LicenseState}} Board of Nursing</p>`,
                        low: `<p>Your nursing license renewal is due soon.</p>
<p><a href="{{.URL}}" class="cta-button">Start Renewal</a></p>
<p>License Services</p>`
                    }
                },
                'state-board-verification': {
                    name: 'State Board Information Request',
                    difficulty: 9,
                    triggers: ['fear', 'authority'],
                    bestFor: ['All Licensed Nurses'],
                    ethicalNote: 'Very high anxiety - use sparingly for mature programs only',
                    platforms: ['microsoft365'],
                    subject: {
                        high: '{{.LicenseState}} BON: License Information Verification Request',
                        medium: 'Board of Nursing - Practice Information Update Required',
                        low: 'License Information Request'
                    },
                    sender: {
                        high: { name: '{{.LicenseState}} Board of Nursing', email: 'verification@{{.LicenseState}}.nursingboard.gov' },
                        medium: { name: 'Board of Nursing', email: 'verify@{{.LicenseState}}-nursing.com' },
                        low: { name: 'Licensure Verification', email: 'verify@license-verify.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}} {{.LastName}}, RN,</p>
<p>The {{.LicenseState}} Board of Nursing is updating licensee records as part of our annual data integrity review.</p>
<p>Please confirm your current practice information is accurate by {{.Deadline}}. This includes:</p>
<ul>
<li>Current employer and practice setting</li>
<li>Contact information</li>
<li>Any name changes since last renewal</li>
</ul>
<p><a href="{{.URL}}" class="cta-button">Verify Practice Information</a></p>
<p>This is a routine administrative request. Failure to respond may delay future renewal processing.</p>
<div class="email-signature">
<p>{{.LicenseState}} Board of Nursing<br>Data Services Division</p>
</div>`,
                        medium: `<p>Dear {{.FirstName}},</p>
<p>The Board of Nursing is requesting an update to your practice information on file.</p>
<p>Please complete this request by {{.Deadline}}.</p>
<p><a href="{{.URL}}" class="cta-button">Update Information</a></p>
<p>Board of Nursing</p>`,
                        low: `<p>Your practice information needs to be verified.</p>
<p><a href="{{.URL}}" class="cta-button">Verify Information</a></p>
<p>Licensure Services</p>`
                    }
                },
                'ce-credits-due': {
                    name: 'CE Credits Due',
                    difficulty: 6,
                    triggers: ['urgency', 'authority'],
                    bestFor: ['All Licensed Nurses'],
                    ethicalNote: 'Moderate scenario - good for intermediate testing',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Continuing Education Reminder - {{.CEHours}} Hours Required by {{.Deadline}}',
                        medium: 'CE Credits Needed: Your renewal period ends soon',
                        low: 'Continuing Education Hours Reminder'
                    },
                    sender: {
                        high: { name: 'Professional Development', email: 'ce@{{.Hospital}}.org' },
                        medium: { name: 'CE Tracking', email: 'ce@nursing-education.com' },
                        low: { name: 'CE Services', email: 'ce@nursing-education.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>Our records indicate you need {{.CEHours}} additional continuing education hours to meet your license renewal requirements by {{.Deadline}}.</p>
<p>{{.Hospital}} offers free CE courses through our Learning Management System. The following courses are available:</p>
<ul>
<li>Pain Management Update (4 hours)</li>
<li>Ethics in Nursing Practice (3 hours)</li>
<li>Medication Safety (2 hours)</li>
</ul>
<p><a href="{{.URL}}" class="cta-button">Browse Available CE Courses</a></p>
<div class="email-signature">
<p>Professional Development<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>You still need continuing education credits before your license renewal deadline. Complete your requirements soon to avoid issues.</p>
<p><a href="{{.URL}}" class="cta-button">View CE Options</a></p>
<p>CE Tracking</p>`,
                        low: `<p>Hello,</p>
<p>Our records show you may need continuing education credits for your upcoming license renewal. View available courses below.</p>
<p><a href="{{.URL}}" class="cta-button">View CE Courses</a></p>
<p>CE Services</p>`
                    }
                },
                'ancc-certification-renewal': {
                    name: 'ANCC Certification Renewal',
                    difficulty: 7,
                    triggers: ['authority', 'urgency', 'fear'],
                    bestFor: ['Bedside RN', 'Nurse Manager'],
                    ethicalNote: 'Professional certification scenario - high credibility',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Your ANCC Certification Renewal - CE Requirements for {{.Year}}',
                        medium: 'ANCC: Certification Renewal Action Required',
                        low: 'Certification Renewal Notice'
                    },
                    sender: {
                        high: { name: 'ANCC Certification', email: 'certification@ana.org' },
                        medium: { name: 'ANCC Renewals', email: 'renewal@ancc-certification.com' },
                        low: { name: 'Certification Services', email: 'cert@nursing-certs.example.net' }
                    },
                    body: {
                        high: `<div class="logo-header"><strong>American Nurses Credentialing Center</strong></div>
<p>Dear {{.FirstName}} {{.LastName}}, RN,</p>
<p>Your ANCC certification is scheduled for renewal in {{.Year}}. As part of the 5-year renewal cycle, you must meet continuing education requirements across professional development categories.</p>
<p><strong>Renewal Requirements:</strong></p>
<ul>
<li>75 contact hours of continuing education</li>
<li>Minimum 25 hours in pharmacology (if applicable)</li>
<li>1,000 practice hours documented</li>
<li>Professional development in at least 2 categories</li>
</ul>
<p>Log in to your ANCC certification portal to verify your hours and submit your renewal application.</p>
<p><a href="{{.URL}}" class="cta-button">Access ANCC Portfolio</a></p>
<div class="email-signature">
<p>American Nurses Credentialing Center<br>8515 Georgia Avenue, Suite 400<br>Silver Spring, MD 20910<br>
<small>certification@ana.org | 1-800-284-2378</small></p>
</div>`,
                        medium: `<p>Dear {{.FirstName}},</p>
<p>Your ANCC certification renewal period is approaching. Please verify you have met all CE requirements.</p>
<p><a href="{{.URL}}" class="cta-button">Check Renewal Status</a></p>
<p>ANCC Certification Services</p>`,
                        low: `<p>Your nursing certification renewal is due.</p>
<p><a href="{{.URL}}" class="cta-button">View Renewal Requirements</a></p>
<p>Certification Services</p>`
                    }
                }
            }
        },

        // ------------------------------------------
        // FINANCIAL CATEGORY
        // ------------------------------------------
        financial: {
            name: 'Financial',
            icon: 'wallet',
            templates: {
                'payroll-discrepancy': {
                    name: 'Payroll Discrepancy Detected',
                    difficulty: 7,
                    triggers: ['fear', 'urgency'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Financial anxiety trigger - use with care',
                    platforms: ['workday'],
                    subject: {
                        high: 'Payroll Notice: Discrepancy Detected for Pay Period {{.PayPeriod}}',
                        medium: 'IMPORTANT: Issue with your recent paycheck - Action needed',
                        low: 'Payroll Notice - Please Review'
                    },
                    sender: {
                        high: { name: 'Payroll Services', email: 'payroll@{{.Hospital}}.org' },
                        medium: { name: 'Payroll Department', email: 'payroll@{{.Hospital}}-hr.com' },
                        low: { name: 'Payroll Services', email: 'payroll@payroll-services.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>During our routine payroll reconciliation, we identified a discrepancy in your pay for the period ending {{.PayPeriod}}.</p>
<p><strong>Details:</strong></p>
<ul>
<li>Expected Hours: 80.0</li>
<li>Recorded Hours: 76.5</li>
<li>Difference: 3.5 hours</li>
</ul>
<p>Please review your timecard in Workday and submit any corrections by {{.Deadline}}. If the hours are correct as recorded, no action is needed.</p>
<p><a href="{{.URL}}" class="cta-button">Review Timecard in Workday</a></p>
<div class="email-signature">
<p>Payroll Services<br>{{.Hospital}} Human Resources</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>We've detected an issue with your recent paycheck that requires your attention. Please log in to review the details.</p>
<p><a href="{{.URL}}" class="cta-button">Review Pay Issue</a></p>
<p>Payroll Department</p>`,
                        low: `<p>Hello,</p>
<p>A payroll item requires your review. Please log in to view the details and verify your information.</p>
<p><a href="{{.URL}}" class="cta-button">Review Payroll</a></p>
<p>Payroll Services</p>`
                    }
                },
                'direct-deposit-update': {
                    name: 'Direct Deposit Update Required',
                    difficulty: 6,
                    triggers: ['urgency', 'fear'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Common scenario - tests response to banking requests',
                    platforms: ['workday'],
                    subject: {
                        high: 'Action Required: Verify Direct Deposit Information',
                        medium: 'Direct Deposit Verification Needed - Next Pay Period',
                        low: 'Direct Deposit Verification Request'
                    },
                    sender: {
                        high: { name: 'Payroll Services', email: 'payroll@{{.Hospital}}.org' },
                        medium: { name: 'HR Payroll', email: 'directdeposit@{{.Hospital}}-pay.com' },
                        low: { name: 'Payroll Services', email: 'deposit@banking-services.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>As part of our annual verification process, we ask that you confirm your direct deposit information is current.</p>
<p>Please log into Workday to verify your banking details are accurate. If no changes are needed, simply confirm the existing information.</p>
<p><a href="{{.URL}}" class="cta-button">Verify Direct Deposit</a></p>
<p>This helps ensure your pay is deposited correctly each pay period.</p>
<div class="email-signature">
<p>Payroll Services<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Please verify your direct deposit information before the next pay period to ensure uninterrupted payment.</p>
<p><a href="{{.URL}}" class="cta-button">Update Direct Deposit</a></p>
<p>HR Payroll</p>`,
                        low: `<p>Hello,</p>
<p>Please verify your direct deposit information to ensure continued accurate payment. Log in to review your current settings.</p>
<p><a href="{{.URL}}" class="cta-button">Verify Information</a></p>
<p>Payroll Services</p>`
                    }
                },
                'w2-available': {
                    name: 'W-2 Available for Download',
                    difficulty: 5,
                    triggers: ['curiosity', 'urgency'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Seasonal scenario - good for Q1 testing',
                    platforms: ['workday'],
                    subject: {
                        high: 'Your {{.TaxYear}} W-2 is Now Available in Workday',
                        medium: 'W-2 Ready: Download your tax document now',
                        low: 'Your W-2 Tax Document is Available'
                    },
                    sender: {
                        high: { name: 'Payroll Services', email: 'payroll@{{.Hospital}}.org' },
                        medium: { name: 'Tax Documents', email: 'w2@{{.Hospital}}-payroll.com' },
                        low: { name: 'Tax Document Services', email: 'w2@tax-documents.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>Your {{.TaxYear}} Form W-2 is now available for viewing and download in Workday.</p>
<p>To access your W-2:</p>
<ol>
<li>Log into Workday</li>
<li>Navigate to Pay > Tax Documents</li>
<li>Select {{.TaxYear}} W-2</li>
</ol>
<p><a href="{{.URL}}" class="cta-button">Access W-2 in Workday</a></p>
<p>Paper copies will be mailed by January 31st to your address on file.</p>
<div class="email-signature">
<p>Payroll Services<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Your W-2 tax document is ready for download. Access it now to start your tax filing.</p>
<p><a href="{{.URL}}" class="cta-button">Download W-2</a></p>
<p>Payroll</p>`,
                        low: `<p>Hello,</p>
<p>Your W-2 tax document for the previous year is now available. Log in to view and download your form.</p>
<p><a href="{{.URL}}" class="cta-button">View W-2</a></p>
<p>Tax Document Services</p>`
                    }
                },
                'missing-punches-alert': {
                    name: 'Missing Punches Alert',
                    difficulty: 6,
                    triggers: ['urgency', 'fear'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Common payroll scenario - moderate anxiety',
                    platforms: ['kronos', 'ukg', 'workday'],
                    subject: {
                        high: 'Missing Punches Alert - Action Required Before Payroll Closes',
                        medium: 'Timekeeping Issue: Missing Punch Detected',
                        low: 'Time Entry Issue - Please Review'
                    },
                    sender: {
                        high: { name: 'Payroll Services', email: 'timekeeping@{{.Hospital}}.org' },
                        medium: { name: 'Time & Attendance', email: 'punches@{{.Hospital}}-payroll.com' },
                        low: { name: 'Time Services', email: 'time@payroll.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>Our time and attendance system has detected a missing punch that needs correction before payroll processes.</p>
<p><strong>Missing Punch Details:</strong></p>
<ul>
<li><strong>Date:</strong> {{.ShiftDate}}</li>
<li><strong>Expected:</strong> Clock Out at 7:30 PM</li>
<li><strong>Recorded:</strong> Missing</li>
</ul>
<p>Please log into the timekeeping system to correct this entry before <strong>{{.Deadline}}</strong>, or contact your supervisor for approval.</p>
<p><a href="{{.URL}}" class="cta-button">Correct Time Entry</a></p>
<p>Failure to correct before payroll closes may result in delayed payment.</p>
<div class="email-signature">
<p>Payroll Services<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A missing punch was detected on your timecard for {{.ShiftDate}}.</p>
<p>Please correct before payroll closes on {{.Deadline}}.</p>
<p><a href="{{.URL}}" class="cta-button">Fix Time Entry</a></p>
<p>Time & Attendance</p>`,
                        low: `<p>A time entry issue requires your attention.</p>
<p><a href="{{.URL}}" class="cta-button">Review Timecard</a></p>
<p>Time Services</p>`
                    }
                },
                'benefits-enrollment-open': {
                    name: 'Benefits Open Enrollment',
                    difficulty: 5,
                    triggers: ['urgency', 'fear'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Seasonal scenario - use during open enrollment periods',
                    platforms: ['workday'],
                    subject: {
                        high: 'Benefits Enrollment Open - Review Your Selections by {{.Deadline}}',
                        medium: 'Open Enrollment: Update Your Benefits Now',
                        low: 'Benefits Enrollment Period Open'
                    },
                    sender: {
                        high: { name: 'Benefits Administration', email: 'benefits@{{.Hospital}}.org' },
                        medium: { name: 'HR Benefits', email: 'enrollment@{{.Hospital}}-hr.com' },
                        low: { name: 'Benefits Services', email: 'benefits@hr-services.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>Annual benefits open enrollment is now open. This is your opportunity to review and make changes to your health, dental, vision, and other benefit elections.</p>
<p><strong>Enrollment Period:</strong> Now through {{.Deadline}}</p>
<p><strong>Important:</strong> If you do not make elections by the deadline, your current benefits will continue (where applicable) or you may lose coverage.</p>
<p>Changes to consider:</p>
<ul>
<li>Health plan options and premiums</li>
<li>FSA and HSA contributions</li>
<li>Life and disability insurance</li>
<li>Dependent coverage updates</li>
</ul>
<p><a href="{{.URL}}" class="cta-button">Review & Enroll Now</a></p>
<div class="email-signature">
<p>Benefits Administration<br>{{.Hospital}} Human Resources</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Open enrollment ends {{.Deadline}}. Review and update your benefits before the deadline.</p>
<p><a href="{{.URL}}" class="cta-button">Enroll Now</a></p>
<p>HR Benefits</p>`,
                        low: `<p>Open enrollment is available.</p>
<p><a href="{{.URL}}" class="cta-button">View Benefits</a></p>
<p>Benefits Services</p>`
                    }
                }
            }
        },

        // ------------------------------------------
        // IT SUPPORT CATEGORY
        // ------------------------------------------
        it: {
            name: 'IT Support',
            icon: 'monitor',
            templates: {
                'system-upgrade': {
                    name: 'System Upgrade Required',
                    difficulty: 4,
                    triggers: ['authority', 'trust'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Low anxiety scenario - good for baseline',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'IT Notice: Scheduled System Update - Action May Be Required',
                        medium: 'Important: System upgrade requires your attention',
                        low: 'System Update Notice'
                    },
                    sender: {
                        high: { name: 'IT Service Desk', email: 'servicedesk@{{.Hospital}}.org' },
                        medium: { name: 'IT Department', email: 'it@{{.Hospital}}-support.com' },
                        low: { name: 'IT Services', email: 'it@hospital-it.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>The IT department will be performing a system upgrade this weekend that may require you to re-authenticate on Monday morning.</p>
<p><strong>What to expect:</strong></p>
<ul>
<li>You may be prompted to enter your password when logging in Monday</li>
<li>Some applications may take longer to load initially</li>
<li>If you experience issues, please contact the Help Desk</li>
</ul>
<p>No action is required before the upgrade. This notice is for your awareness only.</p>
<p><a href="{{.URL}}" class="cta-button">View Upgrade Details</a></p>
<div class="email-signature">
<p>IT Service Desk<br>{{.Hospital}}<br>Help Desk: ext. 4357</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>An important system upgrade requires your attention. Please review the details and take any necessary action.</p>
<p><a href="{{.URL}}" class="cta-button">View Upgrade Info</a></p>
<p>IT Department</p>`,
                        low: `<p>Hello,</p>
<p>An upcoming system update may require action on your part. Please review the details at your convenience.</p>
<p><a href="{{.URL}}" class="cta-button">View Update Details</a></p>
<p>IT Services</p>`
                    }
                },
                'vpn-certificate': {
                    name: 'VPN Certificate Expiring',
                    difficulty: 6,
                    triggers: ['urgency', 'fear'],
                    bestFor: ['Travel Nurse', 'Nurse Manager', 'Admin'],
                    ethicalNote: 'Technical scenario - good for remote workers',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'VPN Certificate Renewal Required - Expires {{.ExpiryDate}}',
                        medium: 'ACTION: Your VPN access certificate needs renewal',
                        low: 'VPN Certificate Renewal Notice'
                    },
                    sender: {
                        high: { name: 'Network Security', email: 'security@{{.Hospital}}.org' },
                        medium: { name: 'VPN Support', email: 'vpn@{{.Hospital}}-network.com' },
                        low: { name: 'Network Services', email: 'vpn@network-access.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>Your VPN security certificate is scheduled to expire on {{.ExpiryDate}}. To maintain remote access capability, please renew your certificate before this date.</p>
<p><strong>Renewal Process:</strong></p>
<ol>
<li>Click the link below while connected to the hospital network</li>
<li>Authenticate with your network credentials</li>
<li>Download and install the new certificate</li>
</ol>
<p><a href="{{.URL}}" class="cta-button">Renew VPN Certificate</a></p>
<div class="email-signature">
<p>Network Security Team<br>{{.Hospital}} IT</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Your VPN certificate needs to be renewed to continue remote access. Please complete the renewal process.</p>
<p><a href="{{.URL}}" class="cta-button">Renew Certificate</a></p>
<p>VPN Support</p>`,
                        low: `<p>Hello,</p>
<p>Your VPN certificate is due for renewal. Please log in to renew your certificate and maintain remote access.</p>
<p><a href="{{.URL}}" class="cta-button">Renew Certificate</a></p>
<p>Network Services</p>`
                    }
                },
                'mfa-reset': {
                    name: 'Set Up Two-Factor Authentication',
                    difficulty: 7,
                    triggers: ['urgency', 'fear'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Tests response to security prompts',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Set Up Two-Factor Authentication - Enhanced Security Required by {{.Deadline}}',
                        medium: 'Action Required: Enable Two-Factor Authentication',
                        low: 'Multi-Factor Authentication Setup'
                    },
                    sender: {
                        high: { name: 'IT Security', email: 'it-security@{{.Hospital}}.org' },
                        medium: { name: 'Security Team', email: 'mfa@{{.Hospital}}-security.com' },
                        low: { name: 'Security Services', email: 'mfa@security-services.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>As part of our enhanced security measures, all users are now required to set up two-factor authentication (2FA) for their accounts.</p>
<p><strong>Deadline:</strong> {{.Deadline}}</p>
<p><strong>MFA Options Available:</strong></p>
<ul>
<li>Microsoft Authenticator app (recommended)</li>
<li>SMS text message</li>
<li>Phone call verification</li>
</ul>
<p>If you do not complete setup by the deadline, your account access may be temporarily suspended until MFA is configured.</p>
<p><a href="{{.URL}}" class="cta-button">Set Up Two-Factor Authentication</a></p>
<p>Need help? Contact the IT Help Desk at ext. 4357.</p>
<div class="email-signature">
<p>IT Security<br>{{.Hospital}}<br>
<small>This message is part of an organization-wide security initiative.</small></p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Two-factor authentication is now required for your account. Please complete setup by {{.Deadline}}.</p>
<p><a href="{{.URL}}" class="cta-button">Enable 2FA Now</a></p>
<p>IT Security</p>`,
                        low: `<p>Two-factor authentication setup is required.</p>
<p><a href="{{.URL}}" class="cta-button">Set Up MFA</a></p>
<p>Security Services</p>`
                    }
                },
                'free-ce-course': {
                    name: 'Free CE Course Offer',
                    difficulty: 5,
                    triggers: ['reciprocity', 'curiosity'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Tests response to free offers - reciprocity trigger',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Complimentary CE Course Available - {{.CEHours}} Free Contact Hours',
                        medium: 'Free CE Credits: Special Offer for Healthcare Staff',
                        low: 'Free Continuing Education Course Available'
                    },
                    sender: {
                        high: { name: 'Professional Development', email: 'education@{{.Hospital}}.org' },
                        medium: { name: 'CE Programs', email: 'ce@nursing-education-offers.com' },
                        low: { name: 'CE Opportunities', email: 'free-ce@ce-opportunities.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>{{.Hospital}} is pleased to offer complimentary access to a {{.CEHours}}-hour continuing education course through our partnership with a leading nursing education provider.</p>
<p><strong>Course:</strong> Advanced Pain Assessment & Management<br>
<strong>Credits:</strong> {{.CEHours}} contact hours (ANCC accredited)<br>
<strong>Cost:</strong> Free for {{.Hospital}} staff</p>
<p>This course counts toward your license renewal requirements. Enrollment is limited.</p>
<p><a href="{{.URL}}" class="cta-button">Enroll Now - Free</a></p>
<div class="email-signature">
<p>Professional Development<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A free CE course is available for healthcare professionals. Earn contact hours at no cost.</p>
<p><a href="{{.URL}}" class="cta-button">Claim Free Course</a></p>
<p>CE Programs</p>`,
                        low: `<p>Hello,</p>
<p>A complimentary continuing education course is available for nursing staff. Enroll to earn free contact hours.</p>
<p><a href="{{.URL}}" class="cta-button">View Free Course</a></p>
<p>CE Opportunities</p>`
                    }
                },
                'password-reset-request': {
                    name: 'Password Reset Request',
                    difficulty: 7,
                    triggers: ['fear', 'urgency'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Tests response to unsolicited password reset emails',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Reset Your Password - Link expires in 24 hours',
                        medium: 'Password Reset Requested - Verify Your Account',
                        low: 'Password Reset Link'
                    },
                    sender: {
                        high: { name: 'IT Help Desk', email: 'noreply@{{.Hospital}}.org' },
                        medium: { name: 'Account Security', email: 'password@{{.Hospital}}-security.com' },
                        low: { name: 'Password Services', email: 'reset@password-services.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>We received a request to reset your password. If you made this request, click below to create a new password.</p>
<p><a href="{{.URL}}" class="cta-button">Reset Password</a></p>
<p><strong>This link will expire in 24 hours.</strong></p>
<p>If you did not request a password reset, please ignore this email. Your password will remain unchanged.</p>
<p>For security concerns, contact the IT Help Desk at ext. 4357.</p>
<div class="email-signature">
<p>IT Help Desk<br>{{.Hospital}}<br>
<small>This is an automated message. Do not reply.</small></p>
</div>`,
                        medium: `<p>A password reset was requested for your account.</p>
<p>Click below to reset your password. Link expires in 24 hours.</p>
<p><a href="{{.URL}}" class="cta-button">Reset Password</a></p>
<p>If you didn't request this, please ignore.</p>
<p>Account Security</p>`,
                        low: `<p>Password reset requested.</p>
<p><a href="{{.URL}}" class="cta-button">Reset Password</a></p>
<p>Password Services</p>`
                    }
                },
                'system-maintenance-epic': {
                    name: 'Epic System Maintenance Notice',
                    difficulty: 4,
                    triggers: ['authority'],
                    bestFor: ['All Roles'],
                    ethicalNote: 'Standard IT communication - low manipulation',
                    platforms: ['epic', 'microsoft365'],
                    subject: {
                        high: 'Scheduled System Maintenance - Epic Downtime {{.ShiftDate}} 2:00 AM - 6:00 AM',
                        medium: 'IT Notice: Scheduled Epic Downtime',
                        low: 'System Maintenance Notice'
                    },
                    sender: {
                        high: { name: 'IT Operations', email: 'helpdesk@{{.Hospital}}.org' },
                        medium: { name: 'IT Services', email: 'it-maintenance@{{.Hospital}}.com' },
                        low: { name: 'IT Department', email: 'it@hospital-it.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.Hospital}} Staff,</p>
<p>This notice is to inform you of scheduled system maintenance affecting Epic access.</p>
<p><strong>Maintenance Window:</strong></p>
<ul>
<li><strong>Date:</strong> {{.ShiftDate}}</li>
<li><strong>Time:</strong> 2:00 AM - 6:00 AM EST</li>
<li><strong>Systems Affected:</strong> Epic Hyperspace, MyChart, Haiku/Canto</li>
</ul>
<p>During this time, please follow established downtime procedures. Paper documentation kits are available at each nursing station.</p>
<p><a href="{{.URL}}" class="cta-button">View Downtime Procedures</a></p>
<p>Contact the IT Help Desk at ext. 4357 with questions.</p>
<div class="email-signature">
<p>IT Operations<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Scheduled maintenance will affect Epic access.</p>
<p><strong>Date:</strong> {{.ShiftDate}}<br>
<strong>Time:</strong> 2:00 AM - 6:00 AM</p>
<p><a href="{{.URL}}" class="cta-button">View Details</a></p>
<p>IT Services</p>`,
                        low: `<p>Scheduled system maintenance notice.</p>
<p><a href="{{.URL}}" class="cta-button">View Details</a></p>
<p>IT Department</p>`
                    }
                }
            }
        },

        // ------------------------------------------
        // VENDOR CATEGORY
        // ------------------------------------------
        vendor: {
            name: 'Vendor',
            icon: 'package',
            templates: {
                'equipment-recall': {
                    name: 'Equipment Recall Notice',
                    difficulty: 6,
                    triggers: ['fear', 'duty'],
                    bestFor: ['Bedside RN', 'Nurse Manager'],
                    ethicalNote: 'Patient safety angle - use thoughtfully',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Medical Device Safety Notice - {{.DeviceName}} Recall',
                        medium: 'URGENT: Equipment recall affects your unit',
                        low: 'Equipment Safety Notice - Action Required'
                    },
                    sender: {
                        high: { name: 'Clinical Engineering', email: 'biomedical@{{.Hospital}}.org' },
                        medium: { name: 'Equipment Safety', email: 'recalls@{{.Hospital}}-safety.com' },
                        low: { name: 'Equipment Safety Services', email: 'recall@equipment-safety.example.net' }
                    },
                    body: {
                        high: `<p>Dear Clinical Staff,</p>
<p>The FDA has issued a Class II recall for {{.DeviceName}} infusion pumps (Model {{.ModelNumber}}) due to a software issue that may affect dosing accuracy.</p>
<p><strong>Action Required:</strong></p>
<ol>
<li>Identify any affected devices in your unit</li>
<li>Remove from service immediately</li>
<li>Complete the online acknowledgment form</li>
</ol>
<p><a href="{{.URL}}" class="cta-button">View Recall Details & Acknowledge</a></p>
<p>Contact Clinical Engineering at ext. 4500 with questions.</p>
<div class="email-signature">
<p>Clinical Engineering Department<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello,</p>
<p>An equipment recall has been issued that may affect your unit. Please review the details and take appropriate action.</p>
<p><a href="{{.URL}}" class="cta-button">View Recall Information</a></p>
<p>Equipment Safety</p>`,
                        low: `<p>Hello,</p>
<p>An equipment safety notice has been issued that may affect devices in your area. Please review the details and acknowledge.</p>
<p><a href="{{.URL}}" class="cta-button">View Safety Notice</a></p>
<p>Equipment Safety Services</p>`
                    }
                },
                'invoice-approval': {
                    name: 'Invoice Approval Required',
                    difficulty: 8,
                    triggers: ['authority', 'urgency'],
                    bestFor: ['Nurse Manager', 'Admin'],
                    ethicalNote: 'BEC-style scenario - for advanced testing',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Invoice #{{.InvoiceNumber}} Pending Your Approval',
                        medium: 'Urgent: Invoice requires approval before payment deadline',
                        low: 'Invoice Approval Required'
                    },
                    sender: {
                        high: { name: 'Accounts Payable', email: 'ap@{{.Hospital}}.org' },
                        medium: { name: 'Finance Department', email: 'invoices@{{.Hospital}}-finance.com' },
                        low: { name: 'Invoice Services', email: 'invoices@vendor-services.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>An invoice from {{.VendorName}} requires your approval before it can be processed for payment.</p>
<p><strong>Invoice Details:</strong></p>
<ul>
<li>Vendor: {{.VendorName}}</li>
<li>Invoice #: {{.InvoiceNumber}}</li>
<li>Amount: \${{.Amount}}</li>
<li>Due Date: {{.DueDate}}</li>
</ul>
<p>Please review and approve or reject this invoice in the procurement system.</p>
<p><a href="{{.URL}}" class="cta-button">Review Invoice</a></p>
<div class="email-signature">
<p>Accounts Payable<br>{{.Hospital}} Finance</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>An invoice needs your urgent approval to meet the payment deadline. Please review and approve.</p>
<p><a href="{{.URL}}" class="cta-button">Approve Invoice</a></p>
<p>Finance Department</p>`,
                        low: `<p>Hello,</p>
<p>An invoice in your approval queue requires attention. Please log in to review and process.</p>
<p><a href="{{.URL}}" class="cta-button">Review Invoice</a></p>
<p>Invoice Services</p>`
                    }
                },
                'contract-renewal': {
                    name: 'Contract Renewal Notice',
                    difficulty: 6,
                    triggers: ['authority', 'urgency'],
                    bestFor: ['Nurse Manager', 'Admin'],
                    ethicalNote: 'Business scenario for management roles',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Contract Renewal: {{.VendorName}} Agreement Expiring {{.ExpiryDate}}',
                        medium: 'Action Required: Vendor contract needs renewal',
                        low: 'Vendor Contract Renewal - Action Needed'
                    },
                    sender: {
                        high: { name: 'Procurement', email: 'procurement@{{.Hospital}}.org' },
                        medium: { name: 'Contracts', email: 'contracts@{{.Hospital}}-procurement.com' },
                        low: { name: 'Contract Services', email: 'contracts@vendor-contracts.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>The service agreement with {{.VendorName}} is set to expire on {{.ExpiryDate}}. As the department contact for this contract, please review the renewal terms.</p>
<p><strong>Contract Summary:</strong></p>
<ul>
<li>Vendor: {{.VendorName}}</li>
<li>Current Term: {{.CurrentTerm}}</li>
<li>Annual Value: \${{.ContractValue}}</li>
<li>Renewal Increase: 3%</li>
</ul>
<p><a href="{{.URL}}" class="cta-button">Review Renewal Terms</a></p>
<div class="email-signature">
<p>Procurement Department<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A vendor contract needs to be renewed soon. Please review the terms and provide approval.</p>
<p><a href="{{.URL}}" class="cta-button">Review Contract</a></p>
<p>Contracts Team</p>`,
                        low: `<p>Hello,</p>
<p>A vendor contract associated with your department is coming up for renewal. Please log in to review the terms before the renewal date.</p>
<p><a href="{{.URL}}" class="cta-button">View Contract Details</a></p>
<p>Contract Services Team</p>`
                    }
                }
            }
        },

        // ------------------------------------------
        // PATIENT SAFETY CATEGORY (NEW)
        // ------------------------------------------
        'patient-safety': {
            name: 'Patient Safety',
            icon: 'heart-pulse',
            templates: {
                'incident-investigation': {
                    name: 'Patient Incident Investigation',
                    difficulty: 8,
                    triggers: ['fear', 'duty', 'authority'],
                    bestFor: ['Bedside RN', 'LPN/LVN', 'Nurse Manager'],
                    ethicalNote: 'High anxiety - reserve for mature security programs only',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Quality Review: Patient Event on {{.Unit}} - Your Input Requested',
                        medium: 'Patient Safety Review - Staff Interview Required',
                        low: 'Quality Department: Patient Event Review Request'
                    },
                    sender: {
                        high: { name: 'Quality & Patient Safety', email: 'quality@{{.Hospital}}.org' },
                        medium: { name: 'Risk Management', email: 'risk@{{.Hospital}}-quality.com' },
                        low: { name: 'Patient Safety Team', email: 'safety@quality-review.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>The Quality & Patient Safety department is conducting a routine review of a patient event that occurred on {{.Unit}} during a recent shift. As part of our Just Culture approach, we are gathering information from staff who may have relevant insights.</p>
<p>Your participation helps us identify system improvements - this is not a disciplinary investigation.</p>
<p><strong>Event Details:</strong></p>
<ul>
<li>Date: {{.ShiftDate}}</li>
<li>Unit: {{.Unit}}</li>
<li>Event Type: Medication timing variance</li>
</ul>
<p>Please complete the brief questionnaire by {{.Deadline}}:</p>
<p><a href="{{.URL}}" class="cta-button">Complete Event Review Form</a></p>
<div class="email-signature">
<p>Quality & Patient Safety Department<br>{{.Hospital}}<br>
<small>This review is conducted in accordance with peer review protection statutes.</small></p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Risk Management is reviewing a patient safety event and requires your input. Please complete the attached questionnaire regarding the incident on {{.Unit}}.</p>
<p>Your response is due within 48 hours.</p>
<p><a href="{{.URL}}" class="cta-button">Complete Questionnaire</a></p>
<p>Risk Management Department</p>`,
                        low: `<p>Dear Staff Member,</p>
<p>Our records indicate you may have information relevant to a patient safety review. Please log in to provide your statement at your earliest convenience.</p>
<p><a href="{{.URL}}" class="cta-button">Provide Statement</a></p>
<p>Patient Safety Team</p>`
                    }
                },
                'medication-error-report': {
                    name: 'Medication Error Follow-up',
                    difficulty: 7,
                    triggers: ['fear', 'authority', 'guilt'],
                    bestFor: ['Bedside RN', 'LPN/LVN'],
                    ethicalNote: 'Triggers professional anxiety - use judiciously',
                    platforms: ['epic', 'cerner'],
                    subject: {
                        high: 'Pharmacy: Medication Discrepancy Verification Needed',
                        medium: 'Medication Administration Query - Response Required',
                        low: 'Pharmacy Department: Medication Record Review'
                    },
                    sender: {
                        high: { name: 'Pharmacy Department', email: 'pharmacy@{{.Hospital}}.org' },
                        medium: { name: 'Pharmacy Services', email: 'pharmacy@{{.Hospital}}-rx.com' },
                        low: { name: 'Medication Safety', email: 'pharmacy@med-safety.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>During our daily medication reconciliation, we identified a discrepancy that requires clarification:</p>
<p><strong>Details:</strong></p>
<ul>
<li>Patient: {{.PatientInitials}}</li>
<li>Date: {{.ShiftDate}}</li>
<li>Medication: Documented as given at 0800</li>
<li>Issue: Dispensing record shows medication returned to pharmacy</li>
</ul>
<p>This is likely a documentation timing issue, but we need to verify for patient safety. Please review and update the record if needed:</p>
<p><a href="{{.URL}}" class="cta-button">Review Medication Record</a></p>
<p>If you have questions, call Pharmacy at ext. 2700.</p>
<div class="email-signature">
<p>Pharmacy Department<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A medication administration record requires your verification. Please review the documentation for accuracy.</p>
<p><a href="{{.URL}}" class="cta-button">Verify Record</a></p>
<p>Pharmacy Services</p>`,
                        low: `<p>Dear Nursing Staff,</p>
<p>Our medication tracking system has flagged a record that may need your review. Please log in to verify the documentation.</p>
<p><a href="{{.URL}}" class="cta-button">Review Record</a></p>
<p>Medication Safety Team</p>`
                    }
                },
                'patient-complaint': {
                    name: 'Patient Family Complaint',
                    difficulty: 9,
                    triggers: ['fear', 'authority', 'guilt'],
                    bestFor: ['Bedside RN', 'Nurse Manager'],
                    ethicalNote: 'Very high anxiety trigger - use only in advanced programs with support',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Patient Experience: Family Feedback Regarding Care on {{.ShiftDate}}',
                        medium: 'Patient Relations Follow-up - Your Response Requested',
                        low: 'Patient Services: Care Feedback Review'
                    },
                    sender: {
                        high: { name: 'Patient Experience', email: 'patientexperience@{{.Hospital}}.org' },
                        medium: { name: 'Patient Relations', email: 'feedback@{{.Hospital}}-care.com' },
                        low: { name: 'Patient Services', email: 'relations@patient-services.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>The Patient Experience team received feedback from a patient's family member regarding care provided on {{.Unit}} during your shift on {{.ShiftDate}}.</p>
<p>The family expressed concerns about communication regarding their loved one's care plan. We would like to understand your perspective to help address their concerns and identify any process improvements.</p>
<p>Please complete this brief response form by {{.Deadline}}:</p>
<p><a href="{{.URL}}" class="cta-button">Provide Your Perspective</a></p>
<p>This is an opportunity for improvement, not a disciplinary matter. Your input is valued.</p>
<div class="email-signature">
<p>Patient Experience Team<br>{{.Hospital}}<br>ext. 3200</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Patient Relations has received feedback that requires your response. Please review and provide your account of the situation.</p>
<p><a href="{{.URL}}" class="cta-button">View Feedback & Respond</a></p>
<p>Patient Relations</p>`,
                        low: `<p>Dear Staff Member,</p>
<p>Patient Services has received feedback regarding care on your unit. Please log in to review and provide your perspective.</p>
<p><a href="{{.URL}}" class="cta-button">Review Feedback</a></p>
<p>Patient Services</p>`
                    }
                }
            }
        },

        // ------------------------------------------
        // DOCUMENTATION CATEGORY (NEW)
        // ------------------------------------------
        documentation: {
            name: 'Documentation',
            icon: 'file-text',
            templates: {
                'chart-completion': {
                    name: 'Chart Completion Reminder',
                    difficulty: 5,
                    triggers: ['duty', 'urgency'],
                    bestFor: ['Bedside RN', 'LPN/LVN'],
                    ethicalNote: 'Common scenario - appropriate for all levels',
                    platforms: ['epic', 'cerner'],
                    subject: {
                        high: 'Documentation Reminder: Incomplete Charts from {{.ShiftDate}}',
                        medium: 'Incomplete Documentation - Action Required',
                        low: 'Chart Documentation Reminder'
                    },
                    sender: {
                        high: { name: 'Health Information Management', email: 'him@{{.Hospital}}.org' },
                        medium: { name: 'Medical Records', email: 'records@{{.Hospital}}-him.com' },
                        low: { name: 'Records Department', email: 'charts@medical-records.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>According to our records, you have incomplete documentation for patients seen on {{.ShiftDate}}. Timely completion ensures accurate patient records and supports quality care.</p>
<p><strong>Incomplete Items:</strong></p>
<ul>
<li>Nursing Assessment - 2 patients</li>
<li>Discharge Instructions - 1 patient</li>
</ul>
<p>Please complete these entries within 24 hours of patient discharge per hospital policy.</p>
<p><a href="{{.URL}}" class="cta-button">Complete Documentation</a></p>
<div class="email-signature">
<p>Health Information Management<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>You have incomplete chart documentation that requires attention. Please log in to complete the outstanding items.</p>
<p><a href="{{.URL}}" class="cta-button">View Incomplete Charts</a></p>
<p>Medical Records</p>`,
                        low: `<p>Dear Staff,</p>
<p>Our system shows you have documentation that may need completion. Please review your chart assignments.</p>
<p><a href="{{.URL}}" class="cta-button">Review Charts</a></p>
<p>Records Department</p>`
                    }
                },
                'discharge-signature': {
                    name: 'Discharge Summary Signature',
                    difficulty: 5,
                    triggers: ['authority', 'duty'],
                    bestFor: ['Bedside RN', 'Nurse Manager'],
                    ethicalNote: 'Routine documentation scenario',
                    platforms: ['epic', 'cerner'],
                    subject: {
                        high: 'Signature Required: Discharge Summary for {{.PatientInitials}}',
                        medium: 'Pending Signature - Discharge Documentation',
                        low: 'Document Signature Required'
                    },
                    sender: {
                        high: { name: 'Case Management', email: 'casemanagement@{{.Hospital}}.org' },
                        medium: { name: 'Discharge Planning', email: 'discharge@{{.Hospital}}-care.com' },
                        low: { name: 'Document Services', email: 'signatures@doc-services.example.net' }
                    },
                    body: {
                        high: `<p>Hi {{.FirstName}},</p>
<p>A discharge summary for patient {{.PatientInitials}} requires your electronic signature to complete the record.</p>
<p><strong>Patient:</strong> {{.PatientInitials}}<br>
<strong>Discharge Date:</strong> {{.ShiftDate}}<br>
<strong>Unit:</strong> {{.Unit}}</p>
<p>Please review and sign at your earliest convenience:</p>
<p><a href="{{.URL}}" class="cta-button">Review & Sign</a></p>
<div class="email-signature">
<p>Case Management<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>A discharge document is pending your signature. Please log in to complete.</p>
<p><a href="{{.URL}}" class="cta-button">Sign Document</a></p>
<p>Discharge Planning</p>`,
                        low: `<p>Dear Staff,</p>
<p>A document requires your electronic signature. Please log in to review and complete.</p>
<p><a href="{{.URL}}" class="cta-button">View Document</a></p>
<p>Document Services</p>`
                    }
                },
                'documentation-audit': {
                    name: 'Documentation Audit Notice',
                    difficulty: 7,
                    triggers: ['fear', 'authority'],
                    bestFor: ['Bedside RN', 'LPN/LVN', 'Nurse Manager'],
                    ethicalNote: 'Authority-based scenario - moderate anxiety',
                    platforms: ['microsoft365'],
                    subject: {
                        high: 'Quality Audit: Chart Documentation Review - {{.Unit}}',
                        medium: 'Documentation Audit - Review Required',
                        low: 'Chart Audit Notification'
                    },
                    sender: {
                        high: { name: 'Quality Improvement', email: 'qi@{{.Hospital}}.org' },
                        medium: { name: 'Audit Team', email: 'audit@{{.Hospital}}-quality.com' },
                        low: { name: 'Quality Review', email: 'audit@quality-services.example.net' }
                    },
                    body: {
                        high: `<p>Dear {{.FirstName}},</p>
<p>As part of our ongoing quality improvement program, the QI department is conducting a focused audit of nursing documentation in {{.Unit}}.</p>
<p>Your charts have been randomly selected for review. This is a routine audit to ensure documentation standards are being met - it is not a response to any specific concern.</p>
<p><strong>Audit Period:</strong> {{.PayPeriod}} - {{.ShiftDate}}</p>
<p>Please acknowledge receipt and confirm your availability for a brief follow-up if needed:</p>
<p><a href="{{.URL}}" class="cta-button">Acknowledge Audit Notice</a></p>
<div class="email-signature">
<p>Quality Improvement Department<br>{{.Hospital}}</p>
</div>`,
                        medium: `<p>Hello {{.FirstName}},</p>
<p>Your documentation has been selected for quality audit. Please review and acknowledge this notice.</p>
<p><a href="{{.URL}}" class="cta-button">Acknowledge</a></p>
<p>Audit Team</p>`,
                        low: `<p>Dear Staff,</p>
<p>Your charts have been selected for a routine quality review. Please log in to acknowledge this notification.</p>
<p><a href="{{.URL}}" class="cta-button">Acknowledge Notice</a></p>
<p>Quality Review Team</p>`
                    }
                }
            }
        }
    },

    // ============================================
    // SMS TEMPLATES
    // ============================================
    sms: {
        'payroll-error': {
            name: 'Payroll Error Notification',
            difficulty: 6,
            triggers: ['fear', 'urgency'],
            bestFor: ['All Roles'],
            ethicalNote: 'Financial trigger - use moderately',
            messages: {
                high: '{{.Hospital}} Payroll: A discrepancy was found in your recent pay. Please verify at {{.URL}}',
                medium: 'ALERT: Issue with your paycheck. Verify now: {{.URL}}',
                low: 'Payroll notice: Please verify your recent pay information at {{.URL}}'
            }
        },
        'shift-alert': {
            name: 'Shift Available Alert',
            difficulty: 5,
            triggers: ['scarcity', 'urgency'],
            bestFor: ['Bedside RN', 'LPN/LVN'],
            ethicalNote: 'Common scenario - appropriate for all',
            messages: {
                high: '{{.Hospital}} Staffing: Open shift available {{.ShiftDate}} in {{.Unit}}. Claim at {{.URL}}',
                medium: 'SHIFT ALERT: Bonus shift available! First come first served: {{.URL}}',
                low: 'Open shift with bonus available. View details: {{.URL}}'
            }
        },
        'password-reset': {
            name: 'Password Reset Link',
            difficulty: 7,
            triggers: ['urgency', 'fear'],
            bestFor: ['All Roles'],
            ethicalNote: 'Tests response to unsolicited security messages',
            messages: {
                high: '{{.Hospital}} IT: Your password reset request. If this wasn\'t you, contact IT. Reset link: {{.URL}}',
                medium: 'Password reset requested for your account. Complete reset: {{.URL}}',
                low: 'Password reset requested. Complete here: {{.URL}}'
            }
        },
        'it-urgent': {
            name: 'IT Urgent Action Required',
            difficulty: 6,
            triggers: ['authority', 'urgency'],
            bestFor: ['All Roles'],
            ethicalNote: 'Authority-based message',
            messages: {
                high: '{{.Hospital}} IT: System maintenance requires you to verify your account by EOD. Details: {{.URL}}',
                medium: 'IT ALERT: Action required on your account. Verify now: {{.URL}}',
                low: 'Account verification required. Complete at: {{.URL}}'
            }
        },
        'benefits-enrollment': {
            name: 'Benefits Enrollment Reminder',
            difficulty: 5,
            triggers: ['urgency', 'fear'],
            bestFor: ['All Roles'],
            ethicalNote: 'Seasonal scenario - good for open enrollment period',
            messages: {
                high: '{{.Hospital}} HR: Open enrollment ends {{.Deadline}}. Review your benefits selections: {{.URL}}',
                medium: 'Benefits enrollment deadline approaching! Don\'t lose coverage: {{.URL}}',
                low: 'Benefits enrollment deadline approaching. Review options: {{.URL}}'
            }
        },
        'schedule-confirmation': {
            name: 'Schedule Confirmation',
            difficulty: 4,
            triggers: ['curiosity', 'urgency'],
            bestFor: ['Bedside RN', 'LPN/LVN', 'Travel Nurse'],
            ethicalNote: 'Low manipulation - good for baseline',
            messages: {
                high: '{{.Hospital}}: Your schedule for next week is ready. View and confirm: {{.URL}}',
                medium: 'Schedule update requires your confirmation. Review: {{.URL}}',
                low: 'Your schedule has been updated. Please confirm: {{.URL}}'
            }
        },
        'patient-safety-alert': {
            name: 'Patient Safety Incident Alert',
            difficulty: 8,
            triggers: ['fear', 'duty', 'authority'],
            bestFor: ['Bedside RN', 'Nurse Manager'],
            ethicalNote: 'High anxiety - reserve for mature programs',
            messages: {
                high: '{{.Hospital}} Quality: A patient event on {{.Unit}} requires your input. Please respond: {{.URL}}',
                medium: 'Patient safety review requires your response. Complete form: {{.URL}}',
                low: 'Quality department requests your input on a patient matter: {{.URL}}'
            }
        },
        'travel-agency-urgent': {
            name: 'Travel Agency Verification',
            difficulty: 7,
            triggers: ['fear', 'authority', 'urgency'],
            bestFor: ['Travel Nurse'],
            ethicalNote: 'Targets travel nurses specifically',
            messages: {
                high: '{{.Hospital}} Credentialing: Your agency documents expire soon. Update at: {{.URL}}',
                medium: 'Travel assignment verification needed. Confirm status: {{.URL}}',
                low: 'Your agency credentials need verification. Update here: {{.URL}}'
            }
        },
        'free-ce-offer': {
            name: 'Free CE Credit Offer',
            difficulty: 5,
            triggers: ['reciprocity', 'curiosity'],
            bestFor: ['All Roles'],
            ethicalNote: 'Tests response to free offers - reciprocity trigger',
            messages: {
                high: '{{.Hospital}} Education: Free 4-hr CE course available for staff. Enroll: {{.URL}}',
                medium: 'Free CE credits available for a limited time. Register now: {{.URL}}',
                low: 'Complimentary CE course available. Claim your spot: {{.URL}}'
            }
        },
        'clinical-system-access': {
            name: 'Clinical System Access Issue',
            difficulty: 6,
            triggers: ['urgency', 'fear'],
            bestFor: ['Bedside RN', 'LPN/LVN'],
            ethicalNote: 'Technical scenario for clinical staff',
            messages: {
                high: '{{.Hospital}} IT: Your {{.Platform}} access needs verification. Confirm at: {{.URL}}',
                medium: 'EHR access issue detected. Verify your account: {{.URL}}',
                low: 'Your clinical system access requires verification: {{.URL}}'
            }
        },
        'license-renewal-urgent': {
            name: 'License Renewal Urgent',
            difficulty: 8,
            triggers: ['fear', 'urgency', 'authority'],
            bestFor: ['Bedside RN', 'LPN/LVN', 'Travel Nurse'],
            ethicalNote: 'High anxiety trigger - use for mature programs',
            messages: {
                high: '{{.LicenseState}} BON: Your RN license expires in 5 days. Renew now to avoid practice interruption: {{.URL}}',
                medium: 'URGENT: Your nursing license expires soon. Complete renewal: {{.URL}}',
                low: 'License renewal reminder. Complete your renewal: {{.URL}}'
            }
        },
        'manager-schedule-request': {
            name: 'Manager Schedule Request',
            difficulty: 7,
            triggers: ['authority', 'urgency', 'reciprocity'],
            bestFor: ['Bedside RN', 'LPN/LVN'],
            ethicalNote: 'Authority-based message impersonating manager',
            messages: {
                high: '{{.ManagerName}}: Can you pick up shift tomorrow {{.ShiftDate}}? Critical staffing need on {{.Unit}}. Reply ASAP or view details: {{.URL}}',
                medium: 'Your manager needs coverage tomorrow. Urgent - please respond: {{.URL}}',
                low: 'Shift coverage needed. Manager requesting your help: {{.URL}}'
            }
        }
    },

    // ============================================
    // CREDENTIAL CAPTURE PAGES (Login Pages)
    // ============================================
    credentialCapture: {
        'microsoft365': {
            name: 'Microsoft 365 Login',
            difficulty: 6,
            description: 'Generic Microsoft 365 credential capture page',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Sign in to your account</title>
    <style>
        body { font-family: 'Segoe UI', sans-serif; background: #f2f2f2; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; padding: 44px; width: 440px; box-shadow: 0 2px 6px rgba(0,0,0,0.2); }
        .logo { margin-bottom: 16px; }
        .logo img { height: 24px; }
        .custom-logo { max-height: 40px; max-width: 200px; margin-bottom: 16px; }
        h1 { font-size: 24px; font-weight: 600; margin: 0 0 24px; }
        input { width: 100%; padding: 12px; border: 1px solid #666; margin-bottom: 16px; font-size: 15px; box-sizing: border-box; }
        input:focus { border-color: #0067b8; outline: none; }
        button { background: #0067b8; color: white; border: none; padding: 12px 24px; font-size: 15px; cursor: pointer; }
        button:hover { background: #005a9e; }
        .links { margin-top: 16px; font-size: 13px; }
        .links a { color: #0067b8; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        {{.CustomLogo}}
        <div class="logo"><strong>Microsoft</strong></div>
        <h1>Sign in</h1>
        <form method="POST" action="{{.URL}}">
            <input type="email" name="email" placeholder="Email, phone, or Skype" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">Sign in</button>
        </form>
        <div class="links">
            <a href="#">Can't access your account?</a>
        </div>
    </div>
</body>
</html>`
        },
        'epic-login': {
            name: 'Epic EHR Login',
            difficulty: 7,
            description: 'Epic-styled credential capture page',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Epic Hyperspace - Login</title>
    <style>
        body { font-family: Arial, sans-serif; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; padding: 40px; width: 400px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); }
        .custom-logo { max-height: 50px; max-width: 200px; display: block; margin: 0 auto 16px; }
        .logo { text-align: center; margin-bottom: 24px; color: #d13138; font-size: 32px; font-weight: bold; }
        h1 { font-size: 18px; text-align: center; margin: 0 0 24px; color: #333; }
        .form-group { margin-bottom: 16px; }
        label { display: block; margin-bottom: 4px; font-size: 14px; color: #666; }
        input { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px; box-sizing: border-box; }
        input:focus { border-color: #d13138; outline: none; }
        button { width: 100%; background: #d13138; color: white; border: none; padding: 12px; font-size: 16px; border-radius: 4px; cursor: pointer; margin-top: 8px; }
        button:hover { background: #b12a2f; }
        .footer { text-align: center; margin-top: 16px; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <div class="container">
        {{.CustomLogo}}
        <div class="logo">Epic</div>
        <h1>{{.Hospital}} - Hyperspace Login</h1>
        <form method="POST" action="{{.URL}}">
            <div class="form-group">
                <label>User ID</label>
                <input type="text" name="username" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" name="password" required>
            </div>
            <button type="submit">Log In</button>
        </form>
        <div class="footer">Epic Systems Corporation</div>
    </div>
</body>
</html>`
        },
        'sso-portal': {
            name: 'SSO Portal Login',
            difficulty: 6,
            description: 'Generic hospital SSO portal',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>{{.Hospital}} - Single Sign-On</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f5f5f5; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; padding: 48px; width: 420px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .logo { text-align: center; margin-bottom: 32px; }
        .logo-text { font-size: 24px; font-weight: 600; color: #2563eb; }
        .custom-logo { max-height: 60px; max-width: 250px; display: block; margin: 0 auto 24px; }
        h1 { font-size: 20px; text-align: center; margin: 0 0 8px; color: #1e293b; }
        .subtitle { text-align: center; color: #64748b; margin-bottom: 24px; font-size: 14px; }
        input { width: 100%; padding: 12px; border: 1px solid #e2e8f0; border-radius: 6px; margin-bottom: 16px; font-size: 15px; box-sizing: border-box; }
        input:focus { border-color: #2563eb; outline: none; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
        button { width: 100%; background: #2563eb; color: white; border: none; padding: 12px; font-size: 16px; border-radius: 6px; cursor: pointer; }
        button:hover { background: #1d4ed8; }
        .help { text-align: center; margin-top: 16px; font-size: 13px; }
        .help a { color: #2563eb; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        {{.CustomLogo}}
        <div class="logo"><span class="logo-text">{{.Hospital}}</span></div>
        <h1>Sign In</h1>
        <p class="subtitle">Use your network credentials</p>
        <form method="POST" action="{{.URL}}">
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">Sign In</button>
        </form>
        <div class="help">
            <a href="#">Forgot password?</a> | <a href="#">Help</a>
        </div>
    </div>
</body>
</html>`
        },
        'cerner-login': {
            name: 'Cerner EHR Login',
            difficulty: 7,
            description: 'Cerner-styled credential capture page',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Cerner Millennium - Login</title>
    <style>
        body { font-family: Arial, sans-serif; background: linear-gradient(135deg, #0072ce 0%, #004d99 100%); margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; padding: 40px; width: 400px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); }
        .custom-logo { max-height: 50px; max-width: 200px; display: block; margin: 0 auto 16px; }
        .logo { text-align: center; margin-bottom: 24px; color: #0072ce; font-size: 28px; font-weight: bold; }
        h1 { font-size: 16px; text-align: center; margin: 0 0 24px; color: #333; }
        .form-group { margin-bottom: 16px; }
        label { display: block; margin-bottom: 4px; font-size: 14px; color: #666; }
        input { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px; box-sizing: border-box; }
        input:focus { border-color: #0072ce; outline: none; }
        button { width: 100%; background: #0072ce; color: white; border: none; padding: 12px; font-size: 16px; border-radius: 4px; cursor: pointer; margin-top: 8px; }
        button:hover { background: #005a9e; }
        .footer { text-align: center; margin-top: 16px; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <div class="container">
        {{.CustomLogo}}
        <div class="logo">Cerner</div>
        <h1>{{.Hospital}} - Millennium Login</h1>
        <form method="POST" action="{{.URL}}">
            <div class="form-group">
                <label>Username</label>
                <input type="text" name="username" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" name="password" required>
            </div>
            <button type="submit">Sign In</button>
        </form>
        <div class="footer">Cerner Corporation</div>
    </div>
</body>
</html>`
        },
        'workday-login': {
            name: 'Workday HR Login',
            difficulty: 6,
            description: 'Workday-styled credential capture page',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Workday - Sign In</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f5f5f5; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; padding: 48px; width: 400px; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.1); }
        .custom-logo { max-height: 50px; max-width: 200px; display: block; margin: 0 auto 16px; }
        .logo { text-align: center; margin-bottom: 8px; }
        .logo-icon { width: 48px; height: 48px; background: #0875e1; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold; }
        h1 { font-size: 20px; text-align: center; margin: 16px 0 8px; color: #1e293b; }
        .subtitle { text-align: center; color: #64748b; margin-bottom: 24px; font-size: 14px; }
        input { width: 100%; padding: 12px; border: 1px solid #d1d5db; border-radius: 8px; margin-bottom: 16px; font-size: 15px; box-sizing: border-box; }
        input:focus { border-color: #0875e1; outline: none; box-shadow: 0 0 0 3px rgba(8,117,225,0.1); }
        button { width: 100%; background: #0875e1; color: white; border: none; padding: 12px; font-size: 16px; border-radius: 8px; cursor: pointer; }
        button:hover { background: #0660c7; }
    </style>
</head>
<body>
    <div class="container">
        {{.CustomLogo}}
        <div class="logo"><div class="logo-icon">W</div></div>
        <h1>{{.Hospital}}</h1>
        <p class="subtitle">Sign in to Workday</p>
        <form method="POST" action="{{.URL}}">
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">Sign In</button>
        </form>
    </div>
</body>
</html>`
        },
        'ukg-login': {
            name: 'UKG Workforce Login',
            difficulty: 7,
            description: 'UKG Pro / Kronos Workforce Central styled credential capture page',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>UKG Pro - Sign In</title>
    <style>
        body { font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif; background: linear-gradient(135deg, #00857c 0%, #006b63 100%); margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; padding: 40px 48px; width: 400px; border-radius: 8px; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
        .custom-logo { max-height: 50px; max-width: 200px; display: block; margin: 0 auto 16px; }
        .logo { text-align: center; margin-bottom: 8px; }
        .logo-text { font-size: 36px; font-weight: 300; color: #00857c; letter-spacing: -1px; }
        .logo-text span { font-weight: 600; }
        h1 { font-size: 18px; text-align: center; margin: 8px 0 24px; color: #333; font-weight: 400; }
        .form-group { margin-bottom: 20px; }
        label { display: block; margin-bottom: 6px; font-size: 14px; color: #555; font-weight: 500; }
        input { width: 100%; padding: 12px 14px; border: 2px solid #e0e0e0; border-radius: 4px; font-size: 15px; box-sizing: border-box; transition: border-color 0.2s; }
        input:focus { border-color: #00857c; outline: none; }
        button { width: 100%; background: #00857c; color: white; border: none; padding: 14px; font-size: 16px; border-radius: 4px; cursor: pointer; font-weight: 500; margin-top: 8px; transition: background 0.2s; }
        button:hover { background: #006b63; }
        .footer { text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid #e0e0e0; }
        .footer a { color: #00857c; text-decoration: none; font-size: 14px; }
        .footer a:hover { text-decoration: underline; }
        .footer-text { color: #999; font-size: 12px; margin-top: 16px; }
    </style>
</head>
<body>
    <div class="container">
        {{.CustomLogo}}
        <div class="logo"><span class="logo-text">UKG <span>Pro</span></span></div>
        <h1>{{.Hospital}} - Workforce Central</h1>
        <form method="POST" action="{{.URL}}">
            <div class="form-group">
                <label>Username</label>
                <input type="text" name="username" placeholder="Enter your username" required>
            </div>
            <div class="form-group">
                <label>Password</label>
                <input type="password" name="password" placeholder="Enter your password" required>
            </div>
            <button type="submit">Sign In</button>
        </form>
        <div class="footer">
            <a href="#">Forgot Password?</a>
            <p class="footer-text">UKG Workforce Central &copy; UKG Inc.</p>
        </div>
    </div>
</body>
</html>`
        },
        'healthstream-login': {
            name: 'HealthStream Learning Login',
            difficulty: 6,
            description: 'HealthStream Learning Center styled credential capture page',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>HealthStream Learning Center - Login</title>
    <style>
        body { font-family: Arial, Helvetica, sans-serif; background: #f4f4f4; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; width: 450px; box-shadow: 0 2px 10px rgba(0,0,0,0.15); }
        .header { background: #0066cc; padding: 20px 30px; }
        .header-logo { color: white; font-size: 22px; font-weight: bold; }
        .header-logo span { font-weight: 300; }
        .custom-logo { max-height: 45px; max-width: 180px; display: block; margin-bottom: 8px; }
        .org-bar { background: #e8e8e8; padding: 12px 30px; border-bottom: 1px solid #ccc; }
        .org-name { font-size: 14px; color: #333; font-weight: 500; }
        .form-container { padding: 30px; }
        h1 { font-size: 18px; color: #333; margin: 0 0 24px; font-weight: normal; }
        .form-group { margin-bottom: 18px; }
        label { display: block; margin-bottom: 6px; font-size: 13px; color: #333; font-weight: bold; }
        input { width: 100%; padding: 10px; border: 1px solid #ccc; font-size: 14px; box-sizing: border-box; }
        input:focus { border-color: #0066cc; outline: none; }
        button { background: #0066cc; color: white; border: none; padding: 12px 30px; font-size: 14px; cursor: pointer; margin-top: 8px; }
        button:hover { background: #0052a3; }
        .help-links { margin-top: 20px; padding-top: 20px; border-top: 1px solid #e0e0e0; }
        .help-links a { color: #0066cc; text-decoration: none; font-size: 13px; display: block; margin-bottom: 8px; }
        .help-links a:hover { text-decoration: underline; }
        .footer { background: #f4f4f4; padding: 15px 30px; font-size: 11px; color: #666; text-align: center; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            {{.CustomLogo}}
            <div class="header-logo">Health<span>Stream</span></div>
        </div>
        <div class="org-bar">
            <span class="org-name">{{.Hospital}}</span>
        </div>
        <div class="form-container">
            <h1>Sign in to Learning Center</h1>
            <form method="POST" action="{{.URL}}">
                <div class="form-group">
                    <label>User ID</label>
                    <input type="text" name="username" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" name="password" required>
                </div>
                <button type="submit">Sign In</button>
            </form>
            <div class="help-links">
                <a href="#">Forgot User ID?</a>
                <a href="#">Forgot Password?</a>
                <a href="#">Need Help?</a>
            </div>
        </div>
        <div class="footer">
            &copy; HealthStream, Inc. All rights reserved.
        </div>
    </div>
</body>
</html>`
        },
        'state-board-login': {
            name: 'State Board of Nursing Portal',
            difficulty: 8,
            description: 'Generic state nursing board portal styled credential capture page',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Board of Nursing - Online Services Portal</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, sans-serif; background: #f0f0f0; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .container { background: white; width: 480px; box-shadow: 0 2px 8px rgba(0,0,0,0.12); }
        .header { background: linear-gradient(180deg, #1a3a5c 0%, #0d2137 100%); padding: 20px 30px; text-align: center; }
        .header-title { color: white; font-size: 18px; font-weight: 600; margin: 0; }
        .header-subtitle { color: #a8c5e2; font-size: 13px; margin-top: 4px; }
        .custom-logo { max-height: 60px; max-width: 200px; display: block; margin: 0 auto 12px; }
        .state-seal { width: 70px; height: 70px; background: #fff; border-radius: 50%; margin: 0 auto 12px; display: flex; align-items: center; justify-content: center; font-size: 32px; color: #1a3a5c; border: 3px solid #c9a227; }
        .nav-bar { background: #c9a227; padding: 8px 20px; }
        .nav-bar a { color: #1a3a5c; text-decoration: none; font-size: 12px; font-weight: 600; margin-right: 20px; }
        .form-container { padding: 30px; }
        .notice { background: #fff8e1; border: 1px solid #ffcc02; padding: 12px; margin-bottom: 20px; font-size: 12px; color: #5d4e00; }
        h1 { font-size: 16px; color: #1a3a5c; margin: 0 0 20px; font-weight: 600; border-bottom: 2px solid #c9a227; padding-bottom: 10px; }
        .form-group { margin-bottom: 16px; }
        label { display: block; margin-bottom: 4px; font-size: 13px; color: #333; font-weight: 600; }
        input { width: 100%; padding: 10px; border: 1px solid #ccc; font-size: 14px; box-sizing: border-box; }
        input:focus { border-color: #1a3a5c; outline: none; }
        .checkbox-group { margin: 16px 0; }
        .checkbox-group label { font-weight: normal; display: flex; align-items: center; gap: 8px; }
        .checkbox-group input { width: auto; }
        button { background: #1a3a5c; color: white; border: none; padding: 12px 28px; font-size: 14px; cursor: pointer; font-weight: 600; }
        button:hover { background: #0d2137; }
        .help-text { margin-top: 20px; font-size: 12px; color: #666; }
        .help-text a { color: #1a3a5c; }
        .footer { background: #1a3a5c; padding: 15px 30px; font-size: 11px; color: #a8c5e2; text-align: center; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            {{.CustomLogo}}
            <div class="state-seal">&#9878;</div>
            <h2 class="header-title">{{.LicenseState}} Board of Nursing</h2>
            <p class="header-subtitle">Online Services Portal</p>
        </div>
        <div class="nav-bar">
            <a href="#">License Lookup</a>
            <a href="#">Renewals</a>
            <a href="#">CE Tracker</a>
            <a href="#">Contact</a>
        </div>
        <div class="form-container">
            <div class="notice">
                <strong>Security Notice:</strong> For your protection, your session will expire after 15 minutes of inactivity.
            </div>
            <h1>Licensee Login</h1>
            <form method="POST" action="{{.URL}}">
                <div class="form-group">
                    <label>License Number</label>
                    <input type="text" name="license_number" placeholder="RN1234567" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" name="password" required>
                </div>
                <div class="checkbox-group">
                    <label><input type="checkbox" name="remember"> Remember my license number</label>
                </div>
                <button type="submit">Sign In</button>
            </form>
            <div class="help-text">
                <a href="#">Forgot Password?</a> | <a href="#">First Time User?</a> | <a href="#">Need Help?</a>
            </div>
        </div>
        <div class="footer">
            {{.LicenseState}} Board of Nursing &bull; Official Government Website
        </div>
    </div>
</body>
</html>`
        }
    },

    // ============================================
    // LANDING PAGE TEMPLATES (Educational)
    // ============================================
    landingPages: {
        'educational': {
            name: 'Educational Reveal Page',
            difficulty: 0,
            description: 'Post-click educational landing page',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Phishing Simulation - Learning Moment</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 20px; }
        .container { max-width: 700px; margin: 0 auto; }
        .card { background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 32px; text-align: center; }
        .header h1 { margin: 0 0 8px; font-size: 24px; }
        .header p { margin: 0; opacity: 0.9; }
        .content { padding: 32px; }
        .alert { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; margin-bottom: 24px; border-radius: 0 8px 8px 0; }
        .alert h3 { margin: 0 0 8px; color: #92400e; }
        h2 { color: #1e293b; margin: 0 0 16px; font-size: 18px; }
        .red-flags { list-style: none; padding: 0; margin: 0 0 24px; }
        .red-flags li { padding: 12px 16px; background: #fef2f2; border-radius: 8px; margin-bottom: 8px; display: flex; align-items: flex-start; gap: 12px; }
        .red-flags li::before { content: "⚠️"; }
        .tips { background: #eff6ff; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .tips h3 { margin: 0 0 12px; color: #1e40af; }
        .tips ul { margin: 0; padding-left: 20px; }
        .tips li { margin-bottom: 8px; color: #1e293b; }
        .cta { text-align: center; padding-top: 16px; border-top: 1px solid #e2e8f0; }
        .cta p { color: #64748b; margin: 0 0 16px; }
        .btn { display: inline-block; background: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 500; }
        .btn:hover { background: #1d4ed8; }
        .footer { text-align: center; padding: 24px; color: #94a3b8; font-size: 13px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <div class="header">
                <h1>This Was a Phishing Simulation</h1>
                <p>This is a learning opportunity, not a penalty</p>
            </div>
            <div class="content">
                <div class="alert">
                    <h3>You clicked on a simulated phishing link</h3>
                    <p>Don't worry - this was a test designed to help you recognize real threats. No data was compromised.</p>
                </div>

                <h2>Red Flags You Might Have Missed</h2>
                <ul class="red-flags">
                    <li>The sender's email address didn't match our official domain</li>
                    <li>The message created artificial urgency to pressure quick action</li>
                    <li>The link URL didn't match our organization's website</li>
                    <li>The request was unusual for this type of communication</li>
                </ul>

                <div class="tips">
                    <h3>How to Spot Phishing Emails</h3>
                    <ul>
                        <li><strong>Check the sender:</strong> Verify the email address matches the claimed sender</li>
                        <li><strong>Hover before clicking:</strong> Check where links actually go before clicking</li>
                        <li><strong>Question urgency:</strong> Legitimate requests rarely require immediate action</li>
                        <li><strong>When in doubt, verify:</strong> Contact the sender through official channels</li>
                        <li><strong>Report suspicious emails:</strong> Use the "Report Phish" button in Outlook</li>
                    </ul>
                </div>

                <div class="cta">
                    <p>Want to learn more about protecting yourself and our patients?</p>
                    <a href="#" class="btn">Take the 2-Minute Security Quiz</a>
                </div>
            </div>
        </div>
        <div class="footer">
            <p>This simulation is part of {{.Hospital}}'s Security Awareness Program.<br>
            Questions? Contact the IT Security Team.</p>
        </div>
    </div>
</body>
</html>`
        },
        'educational-credentials': {
            name: 'Educational Page (Credentials Submitted)',
            difficulty: 0,
            description: 'Post-credential submission educational page - more detailed',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Security Awareness - Important Information</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 20px; }
        .container { max-width: 700px; margin: 0 auto; }
        .card { background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 32px; text-align: center; }
        .header h1 { margin: 0 0 8px; font-size: 24px; }
        .header p { margin: 0; opacity: 0.9; }
        .content { padding: 32px; }
        .alert { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; margin-bottom: 24px; border-radius: 0 8px 8px 0; }
        .alert h3 { margin: 0 0 8px; color: #92400e; }
        .serious-note { background: #fee2e2; border: 1px solid #fecaca; padding: 16px; border-radius: 8px; margin-bottom: 24px; }
        .serious-note h3 { margin: 0 0 8px; color: #b91c1c; }
        h2 { color: #1e293b; margin: 0 0 16px; font-size: 18px; }
        .what-happened { background: #f1f5f9; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .what-happened h3 { margin: 0 0 12px; color: #334155; }
        .what-happened p { margin: 0; color: #475569; }
        .red-flags { list-style: none; padding: 0; margin: 0 0 24px; }
        .red-flags li { padding: 12px 16px; background: #fef2f2; border-radius: 8px; margin-bottom: 8px; padding-left: 40px; position: relative; }
        .red-flags li::before { content: "!"; position: absolute; left: 12px; width: 20px; height: 20px; background: #ef4444; color: white; border-radius: 50%; text-align: center; line-height: 20px; font-weight: bold; font-size: 12px; }
        .tips { background: #eff6ff; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .tips h3 { margin: 0 0 12px; color: #1e40af; }
        .tips ul { margin: 0; padding-left: 20px; }
        .tips li { margin-bottom: 8px; color: #1e293b; }
        .next-steps { background: #ecfdf5; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .next-steps h3 { margin: 0 0 12px; color: #047857; }
        .next-steps ol { margin: 0; padding-left: 20px; }
        .next-steps li { margin-bottom: 8px; color: #1e293b; }
        .cta { text-align: center; padding-top: 16px; border-top: 1px solid #e2e8f0; }
        .cta p { color: #64748b; margin: 0 0 16px; }
        .btn { display: inline-block; background: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 500; margin: 4px; }
        .btn:hover { background: #1d4ed8; }
        .btn-secondary { background: #64748b; }
        .btn-secondary:hover { background: #475569; }
        .footer { text-align: center; padding: 24px; color: #94a3b8; font-size: 13px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <div class="header">
                <h1>You Entered Credentials in a Phishing Simulation</h1>
                <p>This is an important learning opportunity</p>
            </div>
            <div class="content">
                <div class="serious-note">
                    <h3>This was a simulation - your credentials are safe</h3>
                    <p>In a real attack, a criminal would now have your username and password. They could access patient records, send emails as you, or compromise hospital systems.</p>
                </div>

                <div class="what-happened">
                    <h3>What just happened?</h3>
                    <p>You received a simulated phishing email, clicked a link, and entered login credentials on a fake page. This is exactly how real credential theft works - it happens to thousands of healthcare workers every year.</p>
                </div>

                <h2>Red Flags in This Simulation</h2>
                <ul class="red-flags">
                    <li>The sender's email address didn't match our official domain</li>
                    <li>The login page URL was not our real hospital website</li>
                    <li>The message created urgency to pressure quick action</li>
                    <li>You weren't expecting this request</li>
                </ul>

                <div class="next-steps">
                    <h3>What should you do next?</h3>
                    <ol>
                        <li><strong>Don't panic</strong> - this was only a simulation</li>
                        <li><strong>Remember this feeling</strong> - use it to stay vigilant</li>
                        <li><strong>Complete the training</strong> - it takes just 2 minutes</li>
                        <li><strong>Ask questions</strong> - the security team is here to help</li>
                    </ol>
                </div>

                <div class="tips">
                    <h3>Protect Yourself Going Forward</h3>
                    <ul>
                        <li><strong>Never enter credentials</strong> from an email link - go to the site directly</li>
                        <li><strong>Check the URL</strong> before entering any password</li>
                        <li><strong>Use bookmarks</strong> for important sites like Epic, Workday, etc.</li>
                        <li><strong>Report suspicious emails</strong> using the "Report Phish" button</li>
                        <li><strong>When in doubt, call IT</strong> - we'd rather check than clean up a breach</li>
                    </ul>
                </div>

                <div class="cta">
                    <p>Take the next step in your security awareness journey</p>
                    <a href="#" class="btn">Complete Quick Training</a>
                    <a href="#" class="btn btn-secondary">Learn More About Phishing</a>
                </div>
            </div>
        </div>
        <div class="footer">
            <p>{{.Hospital}} Security Awareness Program<br>
            This simulation helps protect our patients and organization.</p>
        </div>
    </div>
</body>
</html>`
        },
        'educational-reporter': {
            name: 'Educational Page (Reporter Celebration)',
            difficulty: 0,
            description: 'Celebration page for users who reported the phishing email',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Great Job! You Spotted the Phish</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 20px; }
        .container { max-width: 700px; margin: 0 auto; }
        .card { background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 40px; text-align: center; }
        .header-icon { font-size: 48px; margin-bottom: 16px; }
        .header h1 { margin: 0 0 8px; font-size: 28px; }
        .header p { margin: 0; opacity: 0.9; font-size: 18px; }
        .content { padding: 32px; }
        .celebration { background: #ecfdf5; border: 2px solid #10b981; padding: 24px; border-radius: 12px; margin-bottom: 24px; text-align: center; }
        .celebration h2 { color: #047857; margin: 0 0 8px; }
        .celebration p { color: #065f46; margin: 0; }
        .badge { display: inline-block; background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); color: #78350f; padding: 8px 16px; border-radius: 20px; font-weight: 600; font-size: 14px; margin-top: 12px; }
        h2 { color: #1e293b; margin: 0 0 16px; font-size: 18px; }
        .what-you-did { background: #f0fdf4; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .what-you-did h3 { margin: 0 0 12px; color: #166534; }
        .what-you-did ul { margin: 0; padding-left: 20px; }
        .what-you-did li { margin-bottom: 8px; color: #15803d; }
        .share-knowledge { background: #eff6ff; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .share-knowledge h3 { margin: 0 0 12px; color: #1e40af; }
        .share-knowledge p { margin: 0 0 12px; color: #1e293b; }
        .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
        .stat { text-align: center; padding: 16px; background: #f8fafc; border-radius: 8px; }
        .stat-number { font-size: 24px; font-weight: bold; color: #2563eb; }
        .stat-label { font-size: 12px; color: #64748b; margin-top: 4px; }
        .cta { text-align: center; padding-top: 16px; border-top: 1px solid #e2e8f0; }
        .cta p { color: #64748b; margin: 0 0 16px; }
        .btn { display: inline-block; background: #10b981; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 500; margin: 4px; }
        .btn:hover { background: #059669; }
        .footer { text-align: center; padding: 24px; color: #94a3b8; font-size: 13px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <div class="header">
                <div class="header-icon">&#127881;</div>
                <h1>Excellent Work, {{.FirstName}}!</h1>
                <p>You correctly identified and reported a phishing attempt</p>
            </div>
            <div class="content">
                <div class="celebration">
                    <h2>You're a Security Champion!</h2>
                    <p>By reporting this phishing simulation, you've demonstrated exactly the kind of vigilance that keeps our patients and organization safe.</p>
                    <span class="badge">Phish Reporter</span>
                </div>

                <div class="what-you-did">
                    <h3>What You Did Right</h3>
                    <ul>
                        <li>You recognized suspicious elements in the email</li>
                        <li>You didn't click on links or enter credentials</li>
                        <li>You reported it through proper channels</li>
                        <li>You helped protect your colleagues</li>
                    </ul>
                </div>

                <div class="stats">
                    <div class="stat">
                        <div class="stat-number">15%</div>
                        <div class="stat-label">of staff reported this simulation</div>
                    </div>
                    <div class="stat">
                        <div class="stat-number">Top 5%</div>
                        <div class="stat-label">You're among our best reporters</div>
                    </div>
                    <div class="stat">
                        <div class="stat-number">100%</div>
                        <div class="stat-label">Security awareness score</div>
                    </div>
                </div>

                <div class="share-knowledge">
                    <h3>Help Your Colleagues</h3>
                    <p>Many of your coworkers clicked on this simulation. Consider sharing what red flags you noticed:</p>
                    <ul style="margin: 12px 0 0; padding-left: 20px;">
                        <li>The sender's email address didn't look right</li>
                        <li>The urgency felt manufactured</li>
                        <li>When something feels "off," trust your instincts</li>
                    </ul>
                </div>

                <div class="cta">
                    <p>Keep up the great work!</p>
                    <a href="#" class="btn">Share Tips with Your Team</a>
                </div>
            </div>
        </div>
        <div class="footer">
            <p>{{.Hospital}} Security Awareness Program<br>
            Thank you for helping protect our patients and data.</p>
        </div>
    </div>
</body>
</html>`
        },
        'educational-brief': {
            name: 'Educational Page (Brief Version)',
            difficulty: 0,
            description: 'Shorter educational page for quick consumption',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Phishing Simulation Complete</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 20px; }
        .container { max-width: 500px; margin: 0 auto; }
        .card { background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; text-align: center; }
        .header { background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; padding: 32px; }
        .header-icon { font-size: 40px; margin-bottom: 12px; }
        .header h1 { margin: 0 0 8px; font-size: 22px; }
        .header p { margin: 0; opacity: 0.9; }
        .content { padding: 24px; }
        .message { margin-bottom: 20px; }
        .message p { color: #475569; line-height: 1.6; margin: 0; }
        .tips-quick { text-align: left; background: #f8fafc; padding: 16px; border-radius: 8px; margin-bottom: 20px; }
        .tips-quick h3 { margin: 0 0 12px; font-size: 14px; color: #1e293b; }
        .tips-quick ul { margin: 0; padding-left: 20px; font-size: 14px; color: #475569; }
        .tips-quick li { margin-bottom: 6px; }
        .btn { display: inline-block; background: #2563eb; color: white; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 500; }
        .btn:hover { background: #1d4ed8; }
        .footer { padding: 16px; color: #94a3b8; font-size: 12px; border-top: 1px solid #e2e8f0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <div class="header">
                <div class="header-icon">&#128274;</div>
                <h1>This Was a Test</h1>
                <p>Phishing Simulation Complete</p>
            </div>
            <div class="content">
                <div class="message">
                    <p>You clicked on a simulated phishing link. This helps us identify training opportunities to keep our organization secure.</p>
                </div>

                <div class="tips-quick">
                    <h3>Quick Tips</h3>
                    <ul>
                        <li>Check sender email addresses carefully</li>
                        <li>Hover over links before clicking</li>
                        <li>When in doubt, report it</li>
                    </ul>
                </div>

                <a href="#" class="btn">Got It</a>
            </div>
            <div class="footer">
                {{.Hospital}} Security Team
            </div>
        </div>
    </div>
</body>
</html>`
        },
        'educational-healthcare': {
            name: 'Educational Page (Healthcare Focus)',
            difficulty: 0,
            description: 'Educational page emphasizing patient data protection',
            html: `<!DOCTYPE html>
<html>
<head>
    <title>Protecting Patient Data - Security Awareness</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 20px; }
        .container { max-width: 700px; margin: 0 auto; }
        .card { background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #0891b2 0%, #0e7490 100%); color: white; padding: 32px; text-align: center; }
        .header h1 { margin: 0 0 8px; font-size: 24px; }
        .header p { margin: 0; opacity: 0.9; }
        .content { padding: 32px; }
        .patient-impact { background: #f0fdfa; border: 1px solid #99f6e4; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .patient-impact h3 { margin: 0 0 12px; color: #0f766e; display: flex; align-items: center; gap: 8px; }
        .patient-impact p { margin: 0; color: #134e4a; }
        .alert { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; margin-bottom: 24px; border-radius: 0 8px 8px 0; }
        .alert h3 { margin: 0 0 8px; color: #92400e; }
        h2 { color: #1e293b; margin: 0 0 16px; font-size: 18px; }
        .scenario { background: #fef2f2; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .scenario h3 { margin: 0 0 12px; color: #991b1b; }
        .scenario p { margin: 0 0 12px; color: #7f1d1d; }
        .scenario ul { margin: 0; padding-left: 20px; color: #7f1d1d; }
        .scenario li { margin-bottom: 6px; }
        .protection { background: #ecfdf5; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
        .protection h3 { margin: 0 0 12px; color: #047857; }
        .protection ul { margin: 0; padding-left: 20px; }
        .protection li { margin-bottom: 8px; color: #1e293b; }
        .hipaa-note { background: #eff6ff; border: 1px solid #bfdbfe; padding: 16px; border-radius: 8px; margin-bottom: 24px; }
        .hipaa-note h4 { margin: 0 0 8px; color: #1e40af; }
        .hipaa-note p { margin: 0; color: #1e3a8a; font-size: 14px; }
        .cta { text-align: center; padding-top: 16px; border-top: 1px solid #e2e8f0; }
        .btn { display: inline-block; background: #0891b2; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 500; }
        .btn:hover { background: #0e7490; }
        .footer { text-align: center; padding: 24px; color: #94a3b8; font-size: 13px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <div class="header">
                <h1>Your Role in Protecting Patient Data</h1>
                <p>This was a phishing simulation - a learning opportunity</p>
            </div>
            <div class="content">
                <div class="alert">
                    <h3>You clicked on a simulated phishing link</h3>
                    <p>This simulation helps us strengthen our defenses. No actual harm occurred.</p>
                </div>

                <div class="patient-impact">
                    <h3>&#129657; Why This Matters for Patient Care</h3>
                    <p>Healthcare is the #1 target for cyberattacks. When credentials are stolen, patient data is at risk. A single compromised account can expose thousands of patient records.</p>
                </div>

                <div class="scenario">
                    <h3>What Could Have Happened</h3>
                    <p>If this had been a real attack, the attacker could have:</p>
                    <ul>
                        <li>Accessed patient medical records</li>
                        <li>Sent emails as you to patients or staff</li>
                        <li>Locked access to critical systems</li>
                        <li>Stolen personal health information</li>
                    </ul>
                </div>

                <div class="protection">
                    <h3>How You Protect Patients</h3>
                    <ul>
                        <li><strong>Verify before you click</strong> - Check sender addresses and URLs</li>
                        <li><strong>Never share credentials</strong> - IT will never ask for your password</li>
                        <li><strong>Report suspicious emails</strong> - One report can stop an attack</li>
                        <li><strong>Stay vigilant</strong> - Attacks often target busy moments</li>
                    </ul>
                </div>

                <div class="hipaa-note">
                    <h4>HIPAA Reminder</h4>
                    <p>Protecting login credentials is part of your HIPAA responsibility. Unauthorized access to PHI - even through phishing - can result in serious consequences for patients and the organization.</p>
                </div>

                <div class="cta">
                    <a href="#" class="btn">Complete HIPAA Security Training</a>
                </div>
            </div>
        </div>
        <div class="footer">
            <p>{{.Hospital}} Security & Compliance<br>
            Protecting patients starts with protecting data.</p>
        </div>
    </div>
</body>
</html>`
        }
    }
};

// Difficulty level descriptions
const DIFFICULTY_LABELS = {
    1: 'Very Easy',
    2: 'Very Easy',
    3: 'Easy',
    4: 'Easy-Moderate',
    5: 'Moderate',
    6: 'Moderate-Hard',
    7: 'Hard',
    8: 'Hard',
    9: 'Very Hard',
    10: 'Spear Phishing'
};

// Role descriptions
const ROLES = {
    'bedside-rn': { name: 'Bedside RN', description: 'Direct patient care nurses' },
    'lpn-lvn': { name: 'LPN/LVN', description: 'Licensed practical/vocational nurses' },
    'travel-nurse': { name: 'Travel Nurse', description: 'Agency and traveling nurses' },
    'nurse-manager': { name: 'Nurse Manager', description: 'Unit managers and supervisors' },
    'admin': { name: 'Administrative Staff', description: 'Non-clinical support staff' }
};

// Trigger descriptions (with friendly display names)
const TRIGGERS = {
    authority: { name: 'Official', description: 'Appeals to official sources or leadership' },
    urgency: { name: 'Time-Sensitive', description: 'Creates time pressure to encourage quick action' },
    fear: { name: 'Consequence', description: 'Warns of negative outcomes if action is not taken' },
    scarcity: { name: 'Exclusive', description: 'Implies limited availability or special access' },
    curiosity: { name: 'Intrigue', description: 'Teases interesting or relevant information' },
    duty: { name: 'Responsibility', description: 'Appeals to professional responsibility and patient care' },
    guilt: { name: 'Obligation', description: 'Creates a sense of personal responsibility' },
    reciprocity: { name: 'Goodwill', description: 'Offers something beneficial in return' },
    social_proof: { name: 'Peer Influence', description: 'References what colleagues are doing' }
};

// Platform configurations
const PLATFORMS = {
    epic: { name: 'Epic', color: '#d13138', font: 'Arial' },
    cerner: { name: 'Cerner', color: '#0072ce', font: 'Arial' },
    kronos: { name: 'Kronos', color: '#00857c', font: 'Arial' },
    workday: { name: 'Workday', color: '#0875e1', font: 'Arial' },
    microsoft365: { name: 'Microsoft 365', color: '#0078d4', font: 'Segoe UI' },
    shiftwizard: { name: 'ShiftWizard', color: '#5c6bc0', font: 'Arial' },
    ukg: { name: 'UKG Pro', color: '#00857c', font: 'Segoe UI' },
    adp: { name: 'ADP', color: '#d0271d', font: 'Arial' },
    healthstream: { name: 'HealthStream', color: '#0066cc', font: 'Arial' },
    relias: { name: 'Relias', color: '#00a3e0', font: 'Arial' },
    ancc: { name: 'ANCC', color: '#003366', font: 'Georgia' }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TEMPLATES, DIFFICULTY_LABELS, ROLES, TRIGGERS, PLATFORMS };
}
