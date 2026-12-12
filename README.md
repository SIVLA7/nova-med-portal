# NOVA MED — Clinical Telemedicine & AI Screening Portal

* **Live Prototype:** [sivla7.github.io/nova-med-portal](https://sivla7.github.io/nova-med-portal/)
* **Full Product Case Study:** [vladsivenkov.com/project-novamed.html](https://vladsivenkov.com/project-novamed.html)
* **Product & Design Lead:** Vladislav Sivenkov


## Overview
**NOVA MED** is a B2B2C clinical telemedicine prototype connecting a **Patient AI Screening Portal** with a **Doctor Clinical Workspace (MIS)**. The platform streamlines pre-visit symptom collection, automated urgency routing, and electronic prescription generation in a clean, sterile medical interface.

## Key Features
- **Interactive 8-Zone Anatomical Body Map:** Front/Back view switcher with clickable clinical zones, symptom checklists, VAS pain scale, and vital signs input (`Temp`, `Pulse`, `BP`, `SpO₂`).
- **AI Screening & Appointment Scheduler:** Real-time urgency scoring (*Routine / Priority / Urgent*), preparation checklists, interactive monthly calendar, and instant slot booking.
- **End-to-End Patient-to-Doctor Sync:** Submitting an appointment automatically transfers the patient's card, vitals, free-text complaints, and attached lab documents (`OCR Ready`) into the doctor's live queue.
- **Doctor Workspace (B2B):** ICD-10 AI diagnostic suggestions, 1-click lab & therapy presets, custom e-prescription builder, and printable clinical summary.

## Modular Architecture
```text
nova-med-portal/
├── index.html             # Semantic entry point & role switcher
├── css/style.css          # Sterile clinical light UI design system
└── js/
    ├── clinicalData.js    # Medical zones, symptoms, lab tests & state
    ├── BodyMap.js         # Interactive front/back SVG anatomy engine
    ├── TriagePanel.js     # AI screening logic, calendar & booking flow
    └── DoctorWorkspace.js # B2B doctor queue, ICD-10 & Rx builder
```
