# Images and drawn figures

Added 17 Dec 2026. Files are in `assets/images/`; entries use a ```` ```fig ```` block (see `scripts/figs.py`). The built site inlines every image, so nothing links outside the page.

## How the files were obtained
The workspace shell cannot reach Wikimedia, so each image was opened in the cloud browser from its Wikimedia Commons file page and captured at viewport size (roughly 420 to 1,000 px wide), then cropped. They are **display-resolution captures, not the archive originals**. Commons metadata below comes from Commons search snippets and the image itself; the file pages could not be fetched whole. **Every row needs checking against its Commons file page before approval.**

Trove (newspaper advertisements) showed a "verifying you are human" screen; it was not bypassed. A Commons advertisement was used instead (flag for John).

## Public-domain basis (Australian rules, to be confirmed)
Australia has no general fair use. Working assumption: published works are in the public domain if the creator died before 1955, anonymous published works 70 years after publication have expired, and photographs taken before 1 Jan 1955 are free. Check each row.

| File | What it is | Creator / date (as recorded) | Source | Used in | Flags |
| --- | --- | --- | --- | --- | --- |
| `leviathan-frontispiece.jpg` | Frontispiece to *Leviathan* | Abraham Bosse (d. 1676), 1651 | Commons, "Leviathan frontispiece cropped British Museum"; BM 1858,0417.283 | `social-contract-hobbes` | Photograph of a museum print; Bosse is long out of copyright. Check the museum's reproduction terms. |
| `lisbon-1755-engraving.jpg` | Copper engraving "Destruction de Lisbon" | Unknown | Commons `1755_Lisbon_earthquake.jpg` | `problem-of-evil` | Date of engraving not verified. Commons caption says "Museum of Lisbon". |
| `eclipse-1919-positive.jpg` | Positive print of the 1919 eclipse plate | Dyson, Eddington and Davidson 1920 | Commons `1919_eclipse_positive.jpg` | `popper-demarcation` | Check that it is from the Sobral plates and that the white dashes mark star positions. |
| `remember-belgium-poster.jpg` | WWI recruiting poster | Not seen | Commons `0_REMEMBER_BELGIUM_-_ENLIST_TO-DAY.JPG`; AWM collection | `ad-misericordiam` | Creator and date unverified. Check AWM rights statement. |
| `queenslanders-poster.jpg` | WWI recruiting poster, c. 1915 | For the Queensland Recruiting Committee | Commons `Queenslanders,_your_country_calls!.JPG`; AWM ARTV00033 | `justification-persuasion` | Check AWM rights statement. |
| `australia-50000-poster.jpg` | WWI recruiting poster, 1915 | Unknown | Commons `Australia_has_promised_Britain_50,000_more_men.JPG`; AWM ARTV00021 | `justification-persuasion` | Check AWM rights statement. |
| `brandreth-allcock-ad.jpg` | Allcock's Porous Plasters / Brandreth's Pills advertisement | Not seen | Commons `Brandreth's_Pills_ad.jpg` (tagged PD-1923) | `misuse-of-argument` | Date and origin unverified; US tag, not an Australian ad. |

## Drawn for this Explorer (no third-party rights)
| File | Data source | Used in |
| --- | --- | --- |
| `semmelweis-mortality.svg` | Hempel, *Philosophy of Natural Science* (1966), ch. 2; figures as in `sources/philosophy-of-science/hempel-pns.md` (1844 to 1846 and 1848; 1847 not given) | `hypothetico-deductive` |
| `abs-religion-2021.svg` | ABS, "Religious affiliation in Australia" (2021 Census); `sources/philosophy-of-religion/abs-census-2021.md` | `religion` |
| `formal-substantive-equality.svg` | The entry's own exam example | `formal-substantive-equality` |
| `searle-chinese-room.svg` | Searle 1980, as described in the entry | `searle-chinese-room` |

## Checker notes (17 Dec 2026, separate agent)
- AWM records (found by the checker, unverified by me): ARTV00033 Queenslanders poster, 1915, Brisbane, printed by A. J. Cumming, Government Printer; ARTV00021, 1915, Adelaide, maker's mark "Syno", rights shown as expired / Public Domain Mark 1.0; a "Remember Belgium: Enlist to-day" record ARTV00843 (1914, Parliamentary Recruiting Committee, Henry Jenkinson Ltd) which may or may not be the same item as the Commons file.
- Credit lines for `remember-belgium-poster`, `brandreth-allcock-ad` and `eclipse-1919-positive` say "to be confirmed": John (or a later chat with browser access) must check the Commons file pages for source, date, maker and licence tag. The eclipse credit must rest on "photograph taken in 1919", not on authors of the 1920 report; whether the plate is Sobral or Principe is unconfirmed.
- Reproduction conditions of the British Museum and AWM are separate from copyright expiry.
- Hobbes frontispiece: attribution to Bosse is conventional.

## Commons file pages confirmed (18 Dec 2026)
Read in the cloud browser:
- `remember-belgium-poster.jpg`: British; published by the Parliamentary Recruiting Committee, London, Poster No. 16, March 1915 (Commons date field 1914); printer Henry Jenkinson Ltd, Kirkstall, Leeds; collections AWM ARTV00843, National Army Museum, Library of Congress. Commons licence: public domain (anonymous, life+70 or fewer). Scan by Jean-Pol Grandmont, released with no separate licence. Anonymous work published 1915: expired in Australia.
- `brandreth-allcock-ad.jpg`: Commons: poster, circa 1885 "per source", unknown author, source Westchester County Archives; tagged PD-US-expired. Anonymous work published c. 1885: expired in Australia.
- `eclipse-1919-positive.jpg`: Commons: 29 May 1919; Plate 1 of Dyson, Eddington and Davidson (1920), Phil. Trans. R. Soc. A; caption quoted there: "a half-tone reproduction of one of the negatives taken with the 4-inch lens at Sobral. This shows the position of the stars". Photograph taken before 1955: expired in Australia. Photographer not named, so not credited.

## Title pages and suffrage petition (added 18 Dec 2026)
John asked for title pages, suffrage material and objects of the ideologies; no portraits or photographs of identifiable people (a group portrait of the Womanhood Suffrage League of NSW, 1902, was found and not used for that reason). No places were added: none found whose link to an entry the entry text supports.

| File | What it is | Source (Commons) | Used in | Rights |
| --- | --- | --- | --- | --- |
| `vindication-1792-title-page.jpg` | Wollstonecraft, *Vindication*, Boston 1792 (first American edition per Commons) | `Vindication1b.jpg` ("Originally from: Library of Congress", per Commons search snippet) | `liberal-feminism` | 1792 printed work |
| `suffrage-petition-1893-nz.jpg` | Rolls of the 1893 NZ women's suffrage petition | `The_1893_Women's_Suffrage_Petition_(16734429368).jpg`, Archives New Zealand on Flickr; Archives NZ ref. Le 1 1893/7a; page read in the cloud browser | `feminist-philosophy` | CC BY-SA 2.0 (attribution and licence in credit; reduced in size from a screenshot of the file page; reference printed on image: Le 1/1893/7a) |
| `on-liberty-1859-title-page.jpg` | Mill, *On Liberty*, London 1859, first edition | `On_Liberty_(first_edition_title_page_via_facsimile).jpg` (scan of a 1974 facsimile) | `harm-principle` | 1859 printed work |
| `two-treatises-1690-title-page.jpg` | Locke, *Two Treatises*, London 1690 | `Locke_treatises_of_government_page.jpg` (Commons snippet gives a loc.gov source URL; not confirmed, so not credited) | `social-contract-locke` | 1690 printed work |
| `communist-manifesto-1848-title-page.jpg` | *Manifest der Kommunistischen Partei*, London, Feb 1848 | `Manifest_der_kommunistischen_Partei_(Marx)_001.jpg` | `socialism` | 1848 printed work |
| `dieu-et-letat-1882-title-page.jpg` | Bakunin, *Dieu et l'État*, Geneva 1882 | `Dieu_et_l'état.jpg` | `anarchism` | 1882 printed work |
| `representative-government-1861-title-page.jpg` | Mill, *Considerations on Representative Government*, London 1861 | `John_Stuart_Mill,_Considerations_on_Representative_Government_(1st_ed,_1861,_title_page).jpg` | `democracy` | 1861 printed work |
