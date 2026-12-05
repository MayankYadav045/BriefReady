
# BriefReady – Architecture & Technical Decisions

## 1. Project Overview
BriefReady is a project brief review platform that helps freelancers and small teams understand incomplete client requirements.

## 2. Technologies Used
- HTML – Structure of the website
- CSS – Styling and responsive design
- JavaScript – Request analysis and user interactions
- Regular Expressions – Detecting project details and missing information
- Browser Print – PDF generation
- Clipboard API – Copying project brief and questions
- GitHub Pages – Website deployment

## 3. System Architecture
1. User enters a client project request.
2. JavaScript processes the request.
3. Rule-based patterns identify available information.
4. Information is categorized as Confirmed, Unclear, and Missing.
5. The system generates an editable project brief.
6. Deliverables checklist and client questions are displayed.
7. User can copy the results or download them as PDF.

## 4. Technical Decisions
- Selected HTML, CSS and JavaScript for a lightweight frontend.
- Used client-side processing to avoid requiring a backend server.
- Used regular expressions and predefined rules for requirement detection.
- Used browser print functionality for PDF export.
- Used GitHub Pages for free static website hosting.

## 5. APIs and External Services
- No external API used.
- No AI model integration currently.
- GitHub Pages is used for hosting.

## 6. Limitations
- Analysis is rule-based, not AI-powered.
- Some wording variations may not be detected correctly.
- User should review and edit the generated brief.

## 7. Future Improvements
- AI-powered requirement analysis.
- More accurate deadline and budget detection.
- User accounts and saved project briefs.
- Export to DOCX format.
