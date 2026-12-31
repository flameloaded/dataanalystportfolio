# Samuel Victor Okon — Data Analyst Portfolio

A responsive, static portfolio built from the supplied CV, photograph and three
ALX certificates, plus the Microsoft Azure Fundamentals (AZ-900) credential supplied by the portfolio owner. It uses plain HTML, CSS and JavaScript with no package
installation, backend, framework, build step, paid template or external asset
requests.

## 1. Open the website locally

1. Extract the ZIP into a folder on your computer.
2. Open the extracted `dataanalystportfolio` folder.
3. Double-click `index.html` to open it in Chrome, Edge, Firefox or another
   modern browser. Keep the folders and files together.
4. If you prefer a local server, open a terminal in the folder and run
   `python -m http.server 8000`, then visit http://localhost:8000.
   This is optional; the website is also designed to work without a server.

## 2. File structure

```
dataanalystportfolio/
├── index.html            # Page content and section structure
├── style.css             # Theme, spacing, layouts, responsive design
├── projects.js           # Editable project records and detail content
├── script.js             # Navigation, filters and accessible dialogs
├── README.md             # Instructions and publication checklist
└── assets/
    ├── images/
    │   ├── samuel-victor-okon.jpg
    │   └── apex_sql_sales_dashboard.png
    ├── documents/
    │   └── Samuel_Victor_Okon_Data_Analyst_CV.pdf
    └── certificates/
        └── README.txt    # How to supply privacy-safe certificate files
```

## 3. Confirm or customize before publishing

- [ ] Approve an email address, LinkedIn URL and GitHub URL for public use.
  Replace the contact placeholders in `index.html` with functioning links.
  Example: `<a href="mailto:you@example.com">Email me</a>`.
  Public websites expose all files in their repository, even if not linked.
- [ ] Review the included PDF CV. It is a public copy of the supplied two-page
  CV with its email address, phone number and profile URLs removed. Lagos,
  Nigeria is retained. The original CV was not included. Replace the public
  copy only with one whose details are approved for publication.
- [ ] Review project descriptions and verify each technology assignment.
  NJFP technologies are programme-level, not independently verified per dashboard.
- [ ] Supply permission-safe project screenshots, links and dataset descriptions.
  Do not upload restricted NJFP records, fellow information or private datasets.
- [ ] Replace the missing findings, recommendations and approach placeholders
  in `projects.js` with confirmed facts.
- [ ] Check the historical LMS snapshot counts and add its approved date if known.
- [ ] Confirm whether the supplied ALX Data Analytics certificate and the CV's
  Explore AI Academy training are the same programme or separate entries.
  They are displayed separately because the CV and certificate describe them
  differently. The certificate details match the visible issuer/date text.
- [ ] Add the AZ-900 issue date and approved credential link when available.
- [ ] Supply redacted public copies of each certificate if you wish to display
  certificate previews and functional View Certificate links. Do not upload
  the certificate originals. See `assets/certificates/README.txt`.
- [ ] Review the supplied professional photograph for permission to publish.
- [ ] Make sure project screenshots, CV and contact links are approved before
  creating a public repository.

The ALX certificate cards state their issue and completion dates as read from the provided images. AZ-900 is listed from the portfolio owner’s information; its issue date and certificate file were not provided. Nothing in the website claims independent authentication.

## 4. Test in your browser

- [ ] Home, About, Projects, Experience, Skills, Certifications and Contact
  navigation links scroll to the correct sections.
- [ ] Resize to a mobile width; open and close the menu, then select a section.
- [ ] Filter All Projects, Excel, SQL, Power BI and Python.
- [ ] Open every project's detail dialog; close it by the × button, Close button
  or Escape. Keyboard Tab should stay within an open dialog and focus should
  return to the project button when it closes.
- [ ] Download the CV and open the PDF.
- [ ] Verify the portrait is visible, natural and not stretched.
- [ ] Confirm the certificate cards are text-only until redacted files are added.
- [ ] After adding approved contacts, confirm links open your intended email
  client or public profiles.
- [ ] Verify no text is clipped or horizontally scrolling at desktop, tablet
  and mobile sizes. Check keyboard navigation and focus outlines.

## 5. Publish with GitHub Pages after approval

1. Create a new GitHub repository (for example, `data-analyst-portfolio`).
2. Upload the contents of this folder to the repository root, not the ZIP or
   the enclosing folder. Ensure `index.html` appears directly at the root.
3. Commit the files. Check the repository contents for private information.
4. In repository **Settings → Pages**, choose deployment from a branch,
   select your main branch and root folder, then save.
5. Once deployment is complete, use the URL displayed by GitHub Pages.
6. Visit the deployed URL and repeat the browser checklist above.

The site has not been published. If you do not want public access yet, keep
the files local until you have reviewed and approved every asset.

## SQL case study update
The first project is the supplied independent Retail Sales and Profitability Analysis Using SQL case study. It is visible under All projects and SQL, and uses the original full-size dashboard image. The project detail dialog includes the documented methodology, KPI table, findings, data-quality checks, SQL example and fictional-data disclosure. Other project records are unchanged.

## Verification performed for this update
JavaScript syntax, project filter and modal-rendering logic (including focus restoration), exact KPI content, relative asset paths, unchanged other project records and supplied dashboard image bytes were checked. Desktop/mobile rendered-browser testing could not be completed because the local Chromium executable is unavailable. Use the browser checklist before publishing; native Escape and focus trapping are provided by the existing dialog implementation.
