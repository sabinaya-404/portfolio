# Design Decisions

## Architectural Design Records
 This document records the key technical and design choices made while building this portfolio, explaining the rationale behind each decision. 

## 1. Why Neo-Brutalism?
 Just wanted to try different theme and less generic than a typical developer portfolio. 
 I guess its not professional enough though.

 ## 2. Why Plain CSS?
 I want to learn CSS instead of relying on Tailwind. Didn't know CSS is this powerful, brah. Might use tailwind in future otherwise I guess I will keep using vanilla CSS as long m not losing my sanity.

 ### 3. Why Modular CSS per Component?
Splitting stylesheets alongside each `.jsx` file keeps each section self-contained, easier to debug, and prevents massive 600+ line CSS files. 
But I guess its getting cluttered too, need to manage those too.

## 4. No empty space in project cards on big screens
On laptop and tablet the project cards were just wide with nothing on the right side, big empty gap sitting there doing nothing. Bigger screen should not mean bigger empty box, brah.
So on wide screens (1024px and up) the card splits in two: text and buttons on the left, a small "what it does" box with points on the right. On mobile it stays one column because the text wraps and fills the space itself anyway. No need to force the two-column thing everywhere.