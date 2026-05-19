# LifeConnect - Compliance Documentation

## Overview
This document outlines the compliance requirements and implementation plan for the LifeConnect blood donor app.

---

## 1. Indian Regulatory Compliance

### 1.1 Digital Personal Data Protection Act (DPDP) 2023

**Requirements:**
- [ ] Explicit user consent for data collection
- [ ] Clear purpose limitation (only for blood donation matching)
- [ ] Data accuracy (user can update their info)
- [ ] Data retention limits
- [ ] Right to deletion (data purge capability)

**Implementation:**
- Add consent checkbox during signup
- Add "Delete my data" option in Profile
- Set data retention: 2 years for inactive accounts
- Document purpose in privacy policy

### 1.2 Aadhaar-Linked Verification (Optional)

**For enhanced trust:**
- [ ] Optional Aadhaar verification flow
- [ ] UIDAI API integration for identity verification
- [ ] Store only verified flag, not Aadhaar number

### 1.3 Hospital/Blood Bank Verification

**Requirements:**
- [ ] Hospital registration verification
- [ ] Blood bank licensing check
- [ ] Admin approval queue for institutional accounts

**Implementation:**
- Add hospital verification status field
- Create admin dashboard for approvals
- Require NABH/FDA registration proof

---

## 2. PHI (Personal Health Information) Compliance

### 2.1 Data Classification

| Data Type | Sensitivity | Protection Required |
|-----------|-------------|---------------------|
| Blood Type | Medium | Basic encryption |
| Medical History | High | Full encryption at rest |
| Last Donation Date | Medium | Basic encryption |
| Hospital Name | Low | None |
| Location (City/Area) | Low | None |

### 2.2 Implementation Requirements

- [ ] Encrypt sensitive health data at rest (Supabase encryption)
- [ ] Encrypt data in transit (HTTPS/TLS)
- [ ] Anonymize patient data in requests (no names, just "Patient")
- [ ] Add data minimization: only collect what's needed
- [ ] Audit logs for data access

### 2.3 Data Handling

```
Patient Request Flow:
1. Requester posts request → Hospital name optional
2. Patient name NOT shown to donors
3. Only blood type, location, urgency visible
4. Contact info revealed ONLY after pledge selected
```

---

## 3. Accessibility (WCAG 2.1 AA)

### 3.1 UI UX Pro Max Requirements Met

✅ High contrast colors (4.5:1 ratio)
✅ 44x44px minimum touch targets  
✅ Focus states visible
✅ Respects prefers-reduced-motion
✅ Semantic HTML equivalent (React Native)

### 3.2 Additional Requirements

- [ ] Add accessibilityLabel to all interactive elements
- [ ] Add accessibilityHint for complex actions
- [ ] Test with screen reader (TalkBack/VoiceOver)
- [ ] Add skip navigation patterns

---

## 4. Security Requirements

### 4.1 Authentication

- [ ] Phone OTP via Supabase Auth
- [ ] Session management with refresh tokens
- [ ] Biometric authentication (optional)

### 4.2 Input Validation

- [ ] Sanitize all user inputs
- [ ] Validate phone numbers (Indian format)
- [ ] Validate blood type against allowed values
- [ ] XSS prevention

### 4.3 Rate Limiting

- [ ] Limit OTP requests (max 5/minute)
- [ ] Limit pledge actions
- [ ] Add request throttling

---

## 5. Implementation Priority

### Phase 1 (MVP - Current)
- Basic authentication
- Request posting
- Pledge functionality

### Phase 2 (Compliance - Before Launch)
- [ ] Add consent flow to signup
- [ ] Add data deletion option
- [ ] Anonymize patient data
- [ ] Add accessibility labels
- [ ] Add input validation

### Phase 3 (Enhanced Trust)
- [ ] Hospital verification flow
- [ ] Aadhaar verification (optional)
- [ ] Audit logs
- [ ] Admin dashboard

---

## 6. Testing Checklist

- [ ] Privacy policy reviewed by legal
- [ ] Consent flow tested
- [ ] Data deletion tested
- [ ] Accessibility tested with screen reader
- [ ] Security audit completed
- [ ] Hospital verification flow tested

---

## 7. Documentation Required

- [ ] Privacy Policy (public)
- [ ] Terms of Service
- [ ] Data Processing Agreement (for hospitals)
- [ ] User consent text
- [ ] Cookie policy (if using analytics)

---

*Last Updated: May 19, 2026*
*Next Review: Before Launch*