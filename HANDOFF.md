**Project Handoff: FindME — Campus Lost and Found
**
1. Architectural Logic 
Design Choice
FindME uses CSS Grid and Flexbox to organize its website layout. CSS Grid is used for layouts that require multiple rows and columns, while Flexbox is used for aligning elements in a single direction.

These layout methods help keep the website organized and responsive on different screen sizes.
Why I chose these layouts
- CSS Grid helps organize item cards and gallery content.
- Flexbox helps align navigation links, buttons, and other interface elements.
- Both methods make the layout easier to maintain without relying on fixed positioning.

Structural Flow
The website follows a consistent structure:

1. Header – Contains the FindME logo and navigation menu.
2. Navigation – Provides access to Home, Lost & Found, Past Items, and About.
3. Main Content – Displays the page's main information, forms, item listings, or gallery.
4. Footer – Contains additional website information and contact details.

The structure uses HTML5 semantic elements where appropriate to make the content easier to understand and maintain.

2. Design Token System 

## Color Palette
The website uses a consistent color palette to maintain its visual identity.

- Primary Color: #c62828
- Secondary Color: #3b3b3b
- Background Color: #f4f4f4
- Text Color: #3b3b3b
- Accent Color: #e53935

Other colors used include:
- #ffffff – White
- #666666 – Secondary text
- #268052 – Success/found status
- #b32626 – Lost status

##Typography
-Main Font: Arial, sans-serif
-Heading Sizes: H1 uses 25px for page titles and 30px–42px for the homepage hero heading. Other headings have different sizes depending on their sections.
-Body Text Size: 16px default, with some sections using 12px–14px.
-Navigation Text Size: 16px on desktop and 14px on smaller screens.

#Spacing System
The website uses different padding, margins, and gaps to maintain proper spacing between its components.
-Small Spacing: 8px
-Medium Spacing: 15px–20px
-Large Spacing: 30px–40px
-These values are currently applied directly in the CSS rather than through reusable CSS custom properties.

#System Proof
The style.css file contains the main visual styles of the website, including its colors, typography, spacing, backgrounds, and component layouts. Consistent values help maintain the website's overall appearance across its different pages.

## 3. Responsive Fluidity 
### Mobile Breakpoint (< 768px)
The mobile layout is designed for smaller screens. Navigation, item cards, forms, and content sections adjust to fit the available screen width.

### Tablet Breakpoint (768px–1024px)
The tablet layout provides more space for content while maintaining proper alignment and readability.

### Desktop Breakpoint (> 1024px)
The desktop layout uses the available screen space to display the navigation, content sections, and item cards in an organized arrangement.

### Fluidity Check
The website should maintain its layout without unwanted horizontal scrolling across screen sizes from 320px to 1920px.
Responsive behavior is handled through CSS media queries and flexible layout properties.

## 4. Accessibility & Performance 

### Lighthouse Accessibility Score
Final Accessibility Score: 95/100

### Accessibility Compliance
The following accessibility practices are used or will be verified:

- Descriptive `alt` attributes for images.
- Appropriate `aria-label` attributes for navigation elements.
- Semantic HTML5 elements such as `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>`.
- Clear labels for form inputs.
- Readable text and sufficient color contrast.
- Proper heading hierarchy.

### Performance Audit
The website is tested using Google Chrome Lighthouse to evaluate accessibility and overall performance.

### Lighthouse Screenshot
![Lighthouse Score Snapshot](assets/images/audit.png)
<img width="551" height="907" alt="lighthouse Screenshot" src="https://github.com/user-attachments/assets/a5d9a5e9-556c-40e9-8524-164ff5d5692a" />

## 5. BEM Component Index
Navigation
Description: Contains the main website navigation and logo.
Related classes: .logo, .nav-links
BEM elements: Not yet implemented
BEM modifiers: Not yet implemented

Item Cards
Description: Displays lost and found item information.
Related classes: .card, .status, .status-lost, .status-found
BEM elements: Not yet implemented
BEM modifiers: Not yet implemented

Report Form
Description: Allows users to submit lost or found item reports.
Related classes: .report-section, .report-box, .button, .cancel-btn, .form-message, .proof-preview, .upload-note
BEM elements: Not yet implemented
BEM modifiers: Not yet implemented

Gallery
Description: Displays previously reported items.
Related classes: .gallery-grid, .gallery-card, .gallery-image-placeholder, .gallery-uploaded-image
BEM elements: Not yet implemented
BEM modifiers: Not yet implemented

Notifications
Description: Displays notifications related to website activities.
Related classes: .notification-button, .notification-count, .notification-panel, .notification-panel-heading, .notification-item, .notification-empty, .notification-close

BEM elements: Not yet implemented
BEM modifiers: Not yet implemented


**Project:** FindME — Campus Lost and Found  
**Live Website:** https://yawyawit.github.io/Final_Exam_Humcom/  
**GitHub Repository:** https://github.com/yawyawit/Final_Exam_Humcom

<img width="217" height="456" alt="image" src="https://github.com/user-attachments/assets/e5a3dbe8-b20e-4bfd-ae87-aec30c52ff54" />

FindME – Project Handoff Project Overview FindME is a school-campus Lost and Found website designed to help students and school staff report, browse, and recover misplaced belongings around campus.

The project is a front-end website built with HTML, CSS, and JavaScript. It currently uses browser localStorage to save submitted reports. Pages

Home (index.html) – Introduces FindME and explains the three-step process: Report, Browse, and Recover. Includes links to browse listings and report an item.
Lost & Found (items.html) – Displays listings, search, type filtering (All, Lost, Found), View Details popups, and Delete Report buttons for user-submitted listings.
Report (report.html) – Form for submitting Lost or Found reports. Fields include report type, item name, description, location, date, and student name.
About (about.html) – Information about the website and its purpose. Files
index.html – Home page
gallery.html - list of past items images

Conclusion
FindME – School Campus Lost and Found Website

FindME is a school campus Lost and Found website designed to help students, teachers, and school personnel report, search for, and recover lost belongings within the school premises. Its main purpose is to make finding missing items easier and more organized by providing a place where lost and found items can be viewed. So instead of posting an lost item on social media, The website FindME will make this easier to browse. The target audience of this website is within the school community itself, especially students who may accidentally lose personal belongings such as IDs, wallets, bags, keys, and other school materials. This will also help our security personel on school campus to be able reduce their work especially on emergencies. The theme of this webiste will most likely more on slight plain background colors to be able to visualize what is being found on the webiste. Overall, Through FindME, the school community can help one another return lost items to their rightful owners.
