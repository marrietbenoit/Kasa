
# Kasa — React Accommodation Rental Platform

A responsive accommodation rental platform built with React and React Router, developed as part of the OpenClassrooms Web Integrator training programme.

## Live Demo

[View Kasa](https://marrietbenoit.github.io/Kasa/)

## Project Overview

Kasa is a front-end application designed to allow users to browse accommodation listings, explore property details and navigate through an intuitive, responsive interface.

The project involved transforming Figma designs into a functional React application using reusable components, dynamic routing and structured accommodation data.

Following the initial development, the application underwent an additional optimisation and accessibility review in preparation for my professional portfolio.

## Technologies Used

- React
- React Router
- JavaScript (ES6+)
- JSX
- CSS3
- HTML5
- Vite
- JSON
- Git and GitHub
- GitHub Actions
- Figma
- Oxlint

## Main Features

- Responsive accommodation listing grid
- Dynamic accommodation detail pages
- Reusable React components
- Interactive image slideshow
- Circular slideshow navigation
- Dynamic image counter
- Independent collapsible sections
- Accommodation ratings and tags
- Host information
- Custom 404 error page
- Invalid accommodation ID handling
- Keyboard-accessible navigation
- Responsive layouts for mobile, tablet and desktop

## Technical Implementation

### React Components

The application is structured around reusable components to improve maintainability and consistency.

- Header
- Footer
- Banner
- Card
- Collapse
- Slideshow

### Routing

React Router manages navigation between the homepage, accommodation detail pages, About page and custom error page.

Dynamic URL parameters identify individual accommodations, while invalid routes and accommodation IDs are handled by the error page.

### State Management

React's useState hook manages interactive components, including the slideshow and collapsible sections.

Each Collapse component maintains its own independent state.

### Data Management

Accommodation information is retrieved from a supplied JSON dataset containing 20 property listings.

The application dynamically displays property information, photographs, descriptions, equipment, ratings and host details.

## Performance Optimisation

An additional optimisation phase was completed to improve loading times, visual stability and overall user experience.

### Image Optimisation

- Converted large SVG banners containing embedded photographs to WebP
- Reduced combined banner file sizes by approximately 98.6%
- Tested responsive accommodation cover images
- Generated 480px and 800px WebP image variants
- Tested centred square cropping and different compression levels
- Implemented lazy loading for non-priority accommodation covers
- Prioritised the first accommodation cover

### Font Optimisation

- Locally hosted Montserrat variable font
- WOFF2 font format
- Font preloading
- Font-display swap
- Removal of external Google Fonts requests

### Code and Layout Optimisation

- Removed unused Vite template assets
- Simplified global CSS
- Added explicit logo dimensions
- Improved layout stability
- Corrected accommodation title spacing
- Removed unsupported automatic dark mode
- Verified code quality using Oxlint


## Lighthouse Performance Results

Final audits performed on the live production website on 4 December 2026.

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 99 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

### Desktop Audit

![Desktop Lighthouse results](screenshots/lighthouse-desktop.png)

### Mobile Audit

![Mobile Lighthouse results](screenshots/lighthouse-mobile.png)

These results reflect the optimised production website deployed through GitHub Pages.

Performance improvements include responsive WebP images, lazy loading, prioritised loading of the first accommodation cover, local font hosting and reduced layout shifts.


## Accessibility

- Semantic HTML structure
- Descriptive alternative text
- Keyboard navigation
- Manual keyboard interaction testing
- Responsive typography
- Accessible navigation and interactive components

## SEO

- Descriptive page title
- Meta description
- French document language
- Custom Kasa favicon
- Semantic page structure

## Responsive Design

The application was tested at the following viewport widths:

| Device | Width | Horizontal overflow |
| --- | --- | --- |
| Small mobile | 320px | None |
| Mobile | 375px | None |
| Tablet | 768px | None |
| Small desktop | 1024px | None |
| Desktop | 1440px | None |


## Screenshots

## Screenshots

### Homepage — Desktop

![Kasa desktop homepage](screenshots/homepage-desktop.webp)

### Homepage — Mobile

![Kasa mobile homepage](screenshots/homepage-mobile.webp)

### Accommodation Details — Desktop

![Accommodation details on desktop](screenshots/accommodation-desktop.webp)

### Accommodation Details — Mobile

![Accommodation details on mobile](screenshots/accommodation-mobile.webp)

### About Page

![Kasa About page](screenshots/about-desktop.webp)

### Interactive Collapse Component

![Expanded Collapse component](screenshots/collapse-open.webp)

### Custom 404 Error Page

![Kasa custom error page](screenshots/error-404.webp)


### Homepage — Desktop

![Kasa desktop homepage](screenshots/homepage-desktop.webp)

### Homepage — Mobile

![Kasa mobile homepage](screenshots/homepage-mobile.webp)

### Accommodation Details — Desktop

![Accommodation details on desktop](screenshots/accommodation-desktop.webp)

### Accommodation Details — Mobile

![Accommodation details on mobile](screenshots/accommodation-mobile.webp)

### About Page

![Kasa About page](screenshots/about-desktop.webp)

### Interactive Collapse Component

![Expanded Collapse component](screenshots/collapse-open.webp)

### Custom 404 Error Page

![Kasa custom error page](screenshots/error-404.webp)

### Lighthouse Performance Results

![Local desktop and mobile Lighthouse results](screenshots/lighthouse.png)

Lighthouse results were obtained during local production-build testing.


## Project Structure

```text
Kasa/
├── .github/
│   └── workflows/
├── frontend/
│   ├── public/
│   │   ├── fonts/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── Router.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/marrietbenoit/Kasa.git
```

Navigate to the front-end directory:

```bash
cd Kasa/frontend
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Code Quality

Run Oxlint:

```bash
npm run lint
```

Latest recorded linting results:

- 0 errors
- 0 warnings
- 14 files checked
- 104 rules applied

## Deployment

The application is deployed using GitHub Pages and GitHub Actions.

The automated deployment workflow:

1. Checks out the repository.
2. Configures Node.js 22.
3. Installs dependencies using npm ci.
4. Builds the application using Vite.
5. Uploads the production build.
6. Deploys the application to GitHub Pages.

The workflow runs automatically when changes are pushed to the main branch and can also be triggered manually.

## Project Limitations

This application is an educational front-end demonstration.

- Accommodation data is supplied through a static JSON file.
- No live back-end or database is connected.
- No booking or payment functionality is implemented.
- Redistribution permission for locally optimised course photographs is pending confirmation.
- The optimised local accommodation covers are currently excluded from version control.

## Skills Developed

- Component-based React architecture
- Dynamic routing
- State management
- Reusable component development
- JSON data manipulation
- Responsive web integration
- Image optimisation
- Web accessibility
- Performance auditing
- SEO optimisation
- Git version control
- Automated deployment

## Credits

- Original project brief, design, accommodation data and images provided by OpenClassrooms.
- Image optimisation and technical improvements by Marriet Benoit.
- Montserrat font distributed under the SIL Open Font License.

## Author

**Marriet Benoit**

Web Integrator | Front-End Developer

[GitHub Profile](https://github.com/marrietbenoit)
