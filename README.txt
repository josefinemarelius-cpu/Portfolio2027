Josefine Marelius – portfolio (Copy 2)
======================================

How to open it
--------------
1. Unzip the folder.
2. Open the folder in Visual Studio Code (File > Open Folder).
3. Open index.html in a browser, or install the "Live Server"
   extension in VS Code and click "Go Live".

What is in the folder
---------------------
index.html ............. Start page
projects.html .......... Projects (with the category filters)
about.html ............. About me
contact.html ........... Contact
cv.html ................ CV
foodsharing.html, underbara-unge.html, behind-the-scenes.html,
tao-teaware.html, byteatern.html, toxiccorp.html,
hotel-guide.html ....... The project pages

style.css .............. ONE stylesheet, linked from every page
script.js .............. ONE script, linked from every page
fonts/ ................. Josefine Hand, my handwriting font
images/ ................ All pictures (WebP format, resized for the web), named after what they show

How the pages are linked
------------------------
Every page has these two lines in <head>:
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>

What script.js does
-------------------
0. Skip link: "Skip to main content" pops up on the first Tab
   and moves keyboard focus past the menu.
1. Light / dark mode, remembered between visits.
2. English / Swedish, remembered between visits. Each page holds
   both versions; data-lang="en" and data-lang="sv" mark them.
3. Image carousels on Foodsharing and Underbara Unge.
4. Category filters on the Projects page.

Accessibility (WCAG 2.2 AAA)
----------------------------
- Every image has a description (alt text). The lace frames are
  decoration, so they have alt="" on purpose; screen readers skip them.
- Every page passes an automated axe check with no issues.
- Test with a screen reader too (NVDA, VoiceOver or TalkBack).

About the class names
---------------------
The layout styles are named .s1, .s2, .s3 … in style.css.
Each one is a style that was used in the design. You can rename
them to clearer names (like .hero or .card) as you work, as long
as you change the name in both the HTML and style.css.
