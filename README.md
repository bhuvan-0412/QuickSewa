
# QuickSewa – One-Tap Civic Grievance Reporter

> 🌐 **Live Web Application**: [https://quick-sewa.vercel.app/](https://quick-sewa.vercel.app/)

[![Live Demo](https://img.shields.io/badge/LIVE%20DEMO-quick--sewa.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://quick-sewa.vercel.app/)
[![Status](https://img.shields.io/badge/Status-Active%20%26%20Deployed-success?style=for-the-badge)](https://quick-sewa.vercel.app/)

---

## About Project

| Idea Sheet Column | Details |
| :--- | :--- |
| **Live Web App** | 🚀 **[https://quick-sewa.vercel.app/](https://quick-sewa.vercel.app/)** |
| **Project Name** | **QuickSewa** (One-Tap Civic Grievance Reporter) |
| **Theme / Category** | CivicTech / Citizen Grievance Redressal |
| **Problem Statement** | Citizens encounter daily civic issues (potholes, garbage, broken streetlights, water leakages, sewage) but existing reporting systems are too complex, time-consuming, lack local language support, and are opaque. |
| **Proposed Solution** | A zero-typing, photo-first, multilingual platform that automatically captures GPS location, generates standardized complaints, and lists issues on a public map for accountability and community verification. |
| **Target Audience** | Citizens (especially non-English speakers, elderly, and digitally underrepresented communities) and Municipal Authorities (Corporations, Ward Officers, Field Engineers). |
| **Core Features (MVP)** | 1. **Photo Upload**: Snap/select a photo.<br>2. **Multilingual UI**: Local language support (English, Telugu).<br>3. **Auto-Geolocation**: Automated GPS capture using browser Geolocation.<br>4. **Auto-Complaint Generation**: Generates templates based on issue type.<br>5. **Public Mapping**: Map visualization using Leaflet & OpenStreetMap.<br>6. **Status Tracking**: Follow complaint stages (Submitted, Review, Assigned, Resolved). |
| **Technology Stack** | • **Frontend**: React / Next.js (App Router), Vanilla CSS, HTML, JS<br>• **Backend & Database**: Supabase (PostgreSQL, Storage, Auth), Next.js API Routes<br>• **AI**: Google Gemini 1.5 Flash Vision API (Auto-categorization from photos)<br>• **Maps**: Leaflet.js, OpenStreetMap |
| **Social Impact** | Empowers grassroots civic action, closes the feedback loop between citizens and ward offices, enhances transparency via public maps, and bridges the digital divide for low-literacy users. |
| **Future Enhancements** | • AI image-based issue type auto-detection.<br>• Voice-based reporting in regional languages.<br>• Text-to-speech for accessibility.<br>• Duplicate complaint detection using spatial metrics.<br>• Automated WhatsApp notifications for status updates. |
| **Vision** | Create a community-driven civic framework where reporting any issue is as simple as taking a photo, enabling responsive and clean neighborhoods for all. |

---

## Problem Statement

Citizens face numerous civic issues every day, including:

* Damaged roads and potholes
* Overflowing garbage bins
* Non-functional streetlights
* Water leakage
* Sewage overflow

Despite these problems, many issues remain unreported because:

* Existing complaint portals are complicated
* Many users are unfamiliar with English
* Users may not know which department to contact
* Writing formal complaints can be difficult
* Reporting often takes too much time

As a result, authorities receive fewer reports than the actual number of issues present in communities.

---

## Proposed Solution

QuickSewa provides a simple, user-friendly platform that allows citizens to report civic issues with minimal effort.

The application:

* Allows photo-based issue reporting
* Supports multiple languages
* Automatically captures location using device GPS
* Generates standardized complaint templates
* Maintains a database of reported issues
* Displays complaints on a public map
* Enables community participation through issue verification

---

## Key Features

### Multilingual Interface

Supports multiple languages including:

* English
* Telugu

This ensures accessibility for a wider population.

### Photo-Based Reporting

Users can upload or capture a photo of the issue directly from their device.

### Location Detection

The platform automatically captures the user's GPS coordinates using browser geolocation services.

### Predefined Complaint Templates

Users do not need to write complaints manually.

Selecting an issue type automatically generates a professional complaint description.

### Issue Categories

* Potholes
* Garbage Collection Issues
* Broken Streetlights
* Water Leakage
* Sewage Problems
* Road Damage
* Encroachments

### Public Complaint Map

Reported issues are displayed on a map, helping citizens and authorities identify problem hotspots.

### Community Verification

Citizens can confirm existing complaints, helping prioritize issues affecting multiple people.

### Status Tracking

Users can monitor complaint progress through stages such as:

* Submitted
* Under Review
* Assigned
* Resolved

---

## Target Audience

### Primary Users

* Residents of Hyderabad
* Residents of Telangana
* Citizens across India
* Non-English speakers
* Underprivileged communities
* Elderly citizens

### Secondary Users

* Municipal Corporations
* Ward Officers
* Civic Engineers
* Urban Development Authorities

---

## System Workflow

1. User opens QuickSewa.
2. User selects their preferred language.
3. User uploads a photo of the civic issue.
4. User selects the issue category.
5. GPS location is captured automatically.
6. A complaint template is generated.
7. User reviews and submits the complaint.
8. Complaint is stored in the database.
9. Complaint appears on the public map.
10. Community members can verify and support the complaint.

---

## Technology Stack

### Frontend

* React.js / Next.js
* HTML
* CSS
* JavaScript

### Backend

* Supabase (Serverless)
* Next.js API / Server Components

### Database

* Supabase
* PostgreSQL

### Storage

* Supabase Storage

### Maps

* OpenStreetMap
* Leaflet.js (CDN)

### Location Services

* Browser Geolocation API

### AI Integration

* Google Gemini 1.5 Flash (Vision API)
* Automatic issue classification from photos

---

## Minimum Viable Product (MVP)

The initial version of QuickSewa will include:

* Multilingual interface
* Photo upload functionality
* Issue category selection
* GPS-based location capture
* Automatic complaint generation
* Complaint submission system
* Basic public map visualization

---

## Future Enhancements

### AI-Based Issue Detection

Automatically identify issue categories from uploaded images.

### Voice-Based Reporting

Allow users to report issues using speech in their native language.

### Text-to-Speech Support

Read complaint details aloud for users with limited literacy.

### Duplicate Complaint Detection

Prevent duplicate reports by identifying nearby existing complaints.

### Priority Scoring

Prioritize complaints based on:

* Severity
* Number of confirmations
* Frequency of reports

### WhatsApp Notifications

Provide complaint status updates through WhatsApp.

### Municipal Integration

Integrate directly with government grievance management systems.

### Offline Reporting

Allow users to save complaints offline and submit them once internet connectivity is restored.

---

## Social Impact

QuickSewa promotes:

* Increased civic participation
* Faster issue reporting
* Better communication between citizens and authorities
* Improved urban maintenance
* Greater transparency and accountability
* Inclusive access for non-English speakers and underprivileged communities

By simplifying the reporting process, QuickSewa empowers citizens to actively contribute to improving their neighborhoods and cities.

---

## Vision

To create a civic reporting platform where every citizen, regardless of language, education level, or technical expertise, can easily report issues and contribute to building cleaner, safer, and more responsive communities.

---

## Why the Name "QuickSewa"?

The name combines two ideas:

* **Quick** – Reporting civic issues should take only a few seconds.
* **Sewa** – Inspired by the concept of public service and community welfare.

QuickSewa reflects our mission of making civic participation fast, accessible, and meaningful for everyone.

---

## Contributors

* **Bhuvan Thota** (@bhuvan-0412 / @bhuvanthota)
  * **Frontend & UI/UX**: Overhauled the UI/UX with modern Poppins typography, drag-and-drop cards, custom chip selectors, and animated success overlays. Implemented the central `LanguageProvider` and localizations for Telugu language support across all interfaces. Created the home page dashboard with animated statistical cards and developed printable grievance report sheets.
  * **Backend, Database & AI**: Developed the vision analysis query flow for Google Gemini 1.5 Flash API to categorize issues from images. Optimized image file compression before upload to speed up response time.
  * **DevOps, Tooling & Compliance**: Created Git hooks using Husky and `lint-staged` for ESLint and Biome formatting.
* **Vishal Borra** (@VishalBorra)
  * **Frontend & UI/UX**: Structured the project layout and customized base styles for mobile and desktop screens. Drafted initial project documentation and UI wireframes.
  * **Backend, Database & AI**: Configured Supabase integration, created PostgreSQL schemas, and developed SQL table migration scripts. Managed geolocation tracking coordinates and integrated the dual-mode location picker.
  * **DevOps, Tooling & Compliance**: Managed repository branching strategy, pull requests, and branch merges.
* **Ram Tejesh Pentela** (@RamTejeshPentela)
  * **Frontend & UI/UX**: Refactored component navigation routing and improved rendering of the complaint details view.
  * **Backend, Database & AI**: Handled API routes for status updates, upvoting metrics, and sorting queries.
  * **DevOps, Tooling & Compliance**: Configured GitLab CI pipelines, GitHub Pages deployments, and resolved compliance checks.
