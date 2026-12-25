# Dr. Vikrant Kaim, Bio Electromagnetic Research Group (v2, QuCIP-style)

New version of Dr. Vikrant Kaim's portfolio, rebuilt to match the layout of the
QuCIP Google Sites page (https://sites.google.com/view/qucip-iitd/home):
top nav with dropdowns, wide banner, announcement strip, PI section +
contact footer strip on every page, and separate sub-pages.

## Pages
Home · Research (Topics / Funding / Facilities / Professional Services /
Invited Talks) · Publications · Teaching (4 course pages) · People (Group / PI) · Gallery

## Build
Publications are parsed from `../sections/publications.html` (34 entries with DOI links):

    python3 generate.py

Output is plain static HTML, deploy the folder as-is (Vercel-ready, see `vercel.json`).

## Content source
All text, photos, and assets are copied from the original site in the parent
directory (`../sections/`, `../awards/`, `../research/`, `../teaching/`, photos, CV).
Nothing from QuCIP (names, text, photos) is included, only the layout/structure.
