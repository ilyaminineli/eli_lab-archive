# Verified artistic content inventory — Ilya Minin (Eli)

**Audit date:** 2026-12-09  
**Scope:** existing `eli_lab_official` website (`dev`), its image and HTML archive, and the structured `eli_lab-archive` repository (`main`).  
**Purpose:** establish what artistic work already exists, how individual works and series relate, what is absent from the public index, what is incorrectly grouped or classified, and what deserves priority in the portfolio.  
**Implementation constraint:** preserve the existing minimal `eli_lab_official` visual language, Bahnshift typography, limited palette and NXT page-template system. This document is a content audit; it does not propose a redesign.

---

## 1. Executive findings

The artistic material is substantially richer than the current public index suggests. The strongest areas are not software engineering or voicebank development. They are:

1. **Physical and material work:** painting, drawing, mixed-media collage and installation.
2. **Photography and image experiments:** especially Serial Experiments Lens, Portraits, Unreal, Uncanny Bar and Single Photos.
3. **Moving image and video art:** experimental film, constructed narratives, collage, digital folklore and audiovisual works.
4. **Performance and exhibition practice:** sound performance, live visual programming, installations and collaborative exhibitions.
5. **Sound and music:** electroacoustic, ambient, experimental composition and collaborative projects, including geztålt and the earlier ELIAS ADAMS catalogue.
6. **Place-based and archive-based artistic research:** Japan / Fuji / folklore, memory, landscape, fictional documentation and JIHANKI.

Technology and UTAU are part of the practice, but should normally appear as **methods, collaborators, production systems or specific work components**, not as the site's primary artist identity.

### Quantitative snapshot

| Source layer | Current evidence |
|---|---:|
| Canonical archive records | 156 total |
| Public archive records | 151 |
| Private records (excluded from public inventory) | 5 |
| Archive status: confirmed / documented / candidate / legacy | 72 / 64 / 12 / 3 |
| Visual assets indexed from `eli_lab_official/images/` | 595 files |
| Asset clusters | 109 |
| HTML files on website branch | 82 total; 76 outside `old_pages/` |
| Current website work-manifest entries | 41 |
| Exact website/archive ID matches | 21 |
| Website IDs needing a canonical crosswalk | 20 |
| Per-work dossier records | 156 |
| Staged media folders | 156 |
| Selected display media in archive `data/media.json` | 0 |

The archive's status vocabulary records provenance, not quality. “Candidate” does not mean the work is unimportant; it means that its present evidence is not yet sufficient for a confident public record.

**Critical separation:** a file existing in the image repository is not the same as a selected, captioned and publication-ready artwork image. The archive currently has 595 indexed visual files but zero selected display items in `data/media.json`. The legacy website does display many images directly in HTML, so the material exists; the new archive's per-work image selection layer has not caught up with it.

---

## 2. Evidence and confidence rules

This inventory distinguishes four things that are easily confused:

- **Work existence:** evidence that a work, series, performance or release exists.
- **Record quality:** whether title, date, medium, description, role and context are actually documented.
- **Media coverage:** whether source images/video exist and whether the website page displays them.
- **Public presentation readiness:** whether the page has usable copy, working image references, correct hierarchy and a clear relation to its parent series or event.

### Confidence labels used below

| Label | Meaning |
|---|---|
| **Page-backed** | The existing website has an identifiable page and/or a viewable image sequence. |
| **Archive-backed** | A canonical record exists in `data/works.json` and is supported by named source material or a traceable repository asset cluster. |
| **Institutionally corroborated** | An independent gallery, exhibition, auction or institutional page confirms a role, date or work detail. |
| **Partial** | The work is identifiable, but a project-specific description, date, authorship, credits or media mapping is incomplete. |
| **Candidate** | The current record is based on a social trace or unresolved project stub; do not promote it as a completed public work yet. |
| **Legacy** | Historical record retained, but its current title, date, authorship or project-specific description still needs verification. |

Where the website and archive disagree, both traces are retained here. No record is silently “corrected” by inference.

---

## 3. Physical, material and visual practice

This is the most underrepresented part of the current portfolio relative to the evidence in the website and archive.

### 3.1 Work-by-work inventory: art-tagged records

The table includes all public archive records currently tagged `art`. It deliberately includes video-art, design and exhibition-related records as well as physical artworks; the classification column exposes those mixed uses rather than pretending they are all the same type of object.

| Year | Work | Archive ID | Medium tags | Archive status | Existing description / evidence |
|---|---|---|---|---|---|
| 2022 | **Без названия 3 / Untitled 3** | `untitled-3` | art, painting | documented | Canvas and acrylic, 200 × 150 cm. |
| 2022 | **A gift to a Jewish fund** | `jewish-gift` | art, drawing | confirmed | Four sheets using pencil, capillary pen, felt-tip pens and crayons. |
| 2026 | **富士山六大妖怪 / Six Yokai of Mount Fuji** | `six-yokai` | video, art | confirmed | Fictional yokai documentary made in Japan as part of the SAIKONEON project. It presents six invented creatures around the foothills of Mount Fuji in the style of Japanese folklore broadcasts |
| 2025 | **Tetopocalypsis** | `tetopocalypsis` | video, art, animation | confirmed | Kasane Teto experimental gallery video / video-art work. |
| 2022 | **Мужская депрессия / Male Depression** | `muyskaya-depressiya` | video, art | confirmed | 2022 video-art work by Ilya Minin (Eli) and sasha e b. It contrasts colour and black-and-white imagery; sasha e b made the audio and Minin the video. |
| 2024 | **Greater Than Lesser** | `greater-than-lesser` | video, art | confirmed | Experimental video art built around the phrase “to see less is to love less.” It uses minimalist imagery to connect visual perception with feeling. |
| 2023 | **Овощи / Vegetables** | `vegetables` | video, art | confirmed | Short experimental audiovisual work by Ilya Minin (Eli) and Igor Yanovsky. |
| 2022 | **Industrial Sanitation and Occupational Hygiene** | `industrial-sanitation` | video, art | confirmed | Collage video on industrial sanitation and occupational hygiene. Its source description lists cut-up editing, Dada technique and Gestalt associations. |
| 2022 | **W** | `w-video-collage` | video, art | confirmed | Early experimental video collage using archive materials from the web. |
| 2022 | **Баронъ** | `baron` | video, art | confirmed | Experimental film / digital folklore work. |
| 2022 | **Бессоница / Insomnia** | `bessonitsa` | video, art | confirmed | Experimental video framed through invented curse and digital folklore. |
| 2020 | **Found Tape** | `found-tape` | video, art | confirmed | Fictional found-tape video about a green cassette carrying a deadly curse. |
| 2019 | **nature** | `nature-2019` | video, art | confirmed | Experimental video art structured around Japanese haiku. |
| 2026 | **Parallel Vienna 2026** | `parallel-vienna-2026` | art, design | documented | Exhibition identity / print material for PARALLEL VIENNA 2026; record established from the current archive project context. |
| 2020s | **Bonza** | `bonza` | cgi, art | confirmed | CG design / identity material preserved in the older archive. |
| 2020 | **Portraits** | `portraits-2020` | art | confirmed | Photo series containing Autoportrait, Branches, Delight, Fish, Korvus, Writer and Loner. |
| 2020 | **Unreal** | `unreal-2020` | art | confirmed | Photo series containing Ball, Cannibal Holocaust, Closer, Crossline, Penumbra, Pump, Unreal, Urusewsky, Velorace and Wires. |
| 2021–2023 | **Serial Experiments Lens** | `serial-experiments-lens` | art | confirmed | Long-running visual series combining digital photographs, collages, analogue collage, binocular optics and CGI. |
| 2021–2023 | **Serial Experiments Lens / Set 1** | `serial-experiments-lens-set-one` | art, cgi | confirmed | Set 1 includes Henny, Herringbony, One and Three Places, Foresst, Hej, Analog Web 2.0, Waterfall, Dim var 1:33, Mountains, Swirl, Purchase, Splashes/Bursts/Flashes and Octo 1. |
| 2023 | **Uncanny Bar** | `uncanny-bar` | art | legacy | Large digital-photo series preserved in the Serial Experiments Lens archive; individual titles are mostly not retained in the source page. |
| 2021–2022 | **Single Photos / 2021–2022** | `single-photos-2021-22` | art | confirmed | Single-image archive including Forrest, Barks, Emotions, Ducks, Deep Yellow Day, Jellytrain, Lamp, Mandarins, Old Man, Sky Is Blue, Synthesizer, To Light and Vogue. |
| 2022 | **Mixed Technique / 2022** | `mixed-technique-2022` | art | confirmed | Series of studies plus Anthology of Black Humor photo collages with manual processing. |
| 2022 | **Painting Studies / Heads 1–3** | `painting-studies-2022` | art, painting | confirmed | Three oil-on-canvas works titled Head 1, Head 2 and Head 3. |
| 2022 | **Refuge** | `refuge-2022` | installation, video, art | documented | Collaboration with Sergey Bratkov and fellow Rodchenko School students, including Ilya Minin; the installation combines photographs, surveillance-camera video and students' written dreams. |
| 2026 | **Переизобретая панк / Re-inventing Punk** | `pereizobretenie-punk` | art, performance, interactive, video | documented | Group exhibition at artist-run-space KУПЕ 23. Ilya Minin is listed as a participant and as a performer in the parallel program with an algorithmic-electronics live set. |
| 2021 | **PATTERN / industrial fabrics** | `pattern-2021` | art, exhibition | documented | Group exhibition of industrial fabrics. |
| 2022 | **Meatpacking Biennale / Part 1** | `meatpacking-part-1` | performance, art, video | documented | Performance/exhibition record with an associated video document and a set of four Untitled acrylic/canvas works. |
| 2026 | **FROW** | `frow` | art | candidate | Recent visual work/post title surfaced in the eli_lab Telegram archive. |
| 2026 | **オポッサム** | `opossum` | art | candidate | Recent visual work/post title surfaced in the eli_lab Telegram archive. |
| 2026 | **エリからエリーへの誕生日プレゼント** | `birthday-gift-eli-to-elly` | art | candidate | Recent work/post title surfaced in the eli_lab Telegram archive. |
| 2026 | **Gift work for SAINT SIN** | `saint-sin-gift` | art | candidate | Recent post describes a new gift work made for SAINT SIN; title and full metadata remain unresolved. |
| 2024–2025 | **Айболит / Aibolit** | `aibolit-sashaeb` | exhibition, art, sound | documented | Exhibition at Gallery Borey, Saint Petersburg, 24.12.2024–11.01.2025, documented by collaborator sasha e b as a joint presentation with Ilya Minin. |
| 2026 | **Re-Punk / Re-Punk Room** | `re-punk` | art, video, interactive, performance | documented | Ilya Minin's Re-Punk contribution to the Переизобретая панк exhibition: repetition and variation, especially repeated drawings of Kasane Teto, paired with an immersive screen/projector setup |
| 2020s | **London Hello** | `london-hello` | art | documented | Photographic series preserved in the historical eli_lab image archive. |
| 2020s | **Orthofuture** | `orthofuture` | art | documented | Photographic series preserved in the historical eli_lab image archive. |
| 2020s | **Pacanbalet** | `pacanbalet` | art | documented | Photographic series preserved in the historical eli_lab image archive. |
| 2020s | **CG Design / Online Shop** | `cg-design-online-shop` | cgi, art | documented | Ten product/object images preserved in the historical CG design archive: Coffee, Dryer, Fridge, Hoodie, Phone, Poster, Smartwatch, TV, Teapot and Vacuum. |
| 2020s | **Album Covers Archive** | `album-covers-archive` | art, cgi | documented | Twenty-one cover designs preserved in the historical CG For Site archive; individual project relationships still need mapping. |
| 2020s | **Logo Archive** | `logo-archive` | art, cgi | documented | Twenty-five logo files preserved in the historical CG For Site archive; individual clients/projects still need mapping. |
| 2020s | **Kasane Teto Character Studies** | `teto-character-studies` | art, cgi | candidate | Large visual archive of Kasane Teto studies and related character images. Individual provenance and privacy/publication status need to be resolved. |
| 2023 | **EWP Project / Presentation Archive** | `ewp-presentation-archive` | art, cgi | documented | Presentation and production stills for EWP Project, including render comparisons and work-in-progress images. |
| 2026 | **PARALLEL VIENNA 2026 — Oleg Ustinov / Artist Statement** | `parallel-vienna-oleg-ustinov` | art, exhibition, documentation | documented | Oleg Ustinov artist-statement presentation at PARALLEL VIENNA 2026, Pav. 13, Room 213. |
| 2022 | **No Skin** | `no-skin` | installation, art | documented | Installation built from a plastic bust, lamp and colored paper; documented in the historical art-practice archive. |
| 2022 | **Эффект Кулешовой / Kuleshov Effect** | `kuleshov-effect` | video, art | confirmed | Video-art collaboration by Varvara Kuleshova and Ilya Minin, filmed at Fund SFERA during Kuleshova's exhibition on dichotomous thinking and dissonance. The video uses hard montage and visual |
| 2024 | **Serval Man** | `serval-man` | video, art | documented | Short reel featuring Serval Sirius, edited by Ilya Minin (Eli). |

### 3.2 Confirmed physical work groups and series

#### Painting

- **Painting Studies / Heads 1–3 (2022):** three oil-on-canvas works. The website's `painting.html` page displays three image files and captions each as Head 1, Head 2 and Head 3.
- **Без названия 3 / Untitled 3 (2022):** a separate 200 × 150 cm canvas-and-acrylic work. It must not be folded into the Heads 1–3 series. VLADEY's lot record documents its material and dimensions and includes Ilya Minin's own explanation of abstraction as a kind of code: forms, strokes and colour changes as a way of recording information. This is the strongest independently documented first-person statement currently found for the visual practice.

#### Drawing

- **A Gift to a Jewish Fund (2022):** four sheets. Materials recorded on the website: pencil, capillary pen, felt-tip pens and crayons. The existing `graphics.html` page contains four image records. Treat the four sheets as one series, not four unrelated projects.

#### Mixed technique and collage

- **Mixed Technique / 2022:** the page contains three mixed-technique studies plus seven works titled *Anthology of Black Humor*. The latter are described as photo collage with manual processing.
- Keep the parent record, the three studies and the seven-part collage sequence connected. Do not flatten the ten image records into ten unrelated top-level portfolio projects.

#### Installation / object

- **No Skin (2022):** plastic bust, lamp and coloured paper; four images are displayed on its individual page. The page also contains a short accompanying text about a glowing firefly. Preserve this as an object/installation record with its text and image documentation, not just a gallery thumbnail.
- The separate `installations.html` page currently contains six image references but effectively no readable title, introduction or work list. The individual No Skin page is stronger evidence than the category page.

#### Other visual and applied-design archives

- **CG / 3D Design Archive:** named studies include Towny, Gaika, Drema, Swirl and Neuron Brain. The archive currently holds a group record; it needs individual image-to-work matching before separate pages are created.
- **CG Design / Online Shop:** ten object/product-image studies (Coffee, Dryer, Fridge, Hoodie, Phone, Poster, Smartwatch, TV, Teapot and Vacuum). Keep this as an applied/design archive until the original brief, client relationship or personal-study status is established.
- **Album Covers Archive:** 21 cover files. Project/release relationships are unresolved. The covers are potentially valuable visual-design work, but should not be presented as 21 autonomous artworks without mapping the releases.
- **Logo Archive:** 25 files. Individual project/client relationships need mapping. Keep it distinct from the fine-art and photographic index.
- **Bonza:** archive labels this as CG design / identity material; individual project context is still thin.
- **Parallel Vienna 2026 identity/print:** an archive record exists, but its description currently says it was established from project context. Do not describe the commission, authorship or exact deliverables as fully verified until the original source files or event documentation are linked.

---

## 4. Photography and image-based practice

Photography should be treated as an independent artistic field, not as an “extra” folder under Art Practice. The existing archive shows repeated investigation of optics, framing, distortion, collage, digital/analogue processing and constructed visual relations.

### 4.1 Series hierarchy

| Parent / series | Child works or known contents | Website evidence | Archive evidence | Assessment |
|---|---|---|---|---|
| **Serial Experiments Lens (2021–2023)** | Set 1; Uncanny Bar | Parent page links Set 1 and Uncanny Bar; Set 1 displays 14 images; Uncanny Bar displays 23 | Parent and Set 1 records; Uncanny Bar record; image archive has a 33-file Uncanny Bar cluster | Strong central series. Preserve parent/child relation and investigate the 10 images not shown on the old page |
| **Portraits (2020)** | Autoportrait, Branches, Delight, Fish, Korvus, Writer, Loner | Seven named images | Portraits archive record; asset cluster has eight files | A coherent named series; keep as one parent with seven work/image entries |
| **Autoportrait** | Four separate digital portrait images | Separate page with four images | No separate canonical archive record found | Possible separate study set or overlap with the Autoportrait item inside Portraits. Do not merge until image-by-image comparison |
| **Unreal (2020)** | Ball, Cannibal Holocaust, Closer, Crossline, Penumbra, Pump, Unreal, Urusewsky, Velorace, Wires | Ten named images | Unreal record; asset cluster has eleven files | Strong completed series. Reconcile the extra asset and preserve all ten titles |
| **Single Photos (2021–2022)** | Forrest, Barks, Emotions, Ducks, Deep Yellow Day, Jellytrain, Lamp, Mandarins, Old Man, Sky Is Blue, Synthesizer, To Light, Vogue | Thirteen named images currently displayed | Archive record and 18-file asset cluster | Index the 13 named works; hold the five additional assets as unmatched until identified |
| **Orthofuture** | Nine displayed images | Individual page, H1 present | Archive series; image cluster has ten files | Published series, but one asset is not displayed |
| **London Hello** | Seven displayed images; page contains the “Dear William…” text | Individual page with title and a distinctive caption/text | Archive series; image cluster has eight files | Feature as a photographic work with its textual component; reconcile the eighth file |
| **Пацанский балет / Pacanbalet** | Seven displayed images | Individual photographic-series page | Archive record and eight-file image cluster | Currently classified as a photo series. Confirm date and whether another work uses the same title before merging or renaming |

### 4.2 Exact page-integrity findings

These are not requests for a new gallery design. They are defects in the existing modular pages:

- `autoportrait.html`, `portraits.html` and `unreal.html` have empty H1 elements. Their image paths use Windows backslashes rather than web URL separators.
- `serial_experiments_lens.html`, `set_one.html` and `uncanny_bar.html` also have empty H1 elements; the child pages use Windows-style image paths.
- `single_photos.html` has an empty H1 and displays 13 images, while the asset inventory contains 18.
- `Uncanny Bar` displays 23 images, while the indexed folder contains 33. The ten unshown files must be inspected before deciding whether they are missing works, alternates or duplicates.
- The archive's `Portraits` record describes seven titled photographs; a separate `Autoportrait` page has four images. These are different page/file groups and should not be joined purely because the title repeats.
- `photoseries.html` itself has six image references but no readable H1 or useful body copy. It needs to function as a series index using the existing NXT card/list pattern.

---

## 5. CGI, 3D and digital image-making

CGI should be represented as an image-making practice and production medium, not automatically as “software work.”

| Series / work | Evidence | Classification recommendation |
|---|---|---|
| **3D Essentials (2020–2021)** | Twelve-image sequence with a complete individual page | CGI study series / selected visual studies |
| **Semi-Spatial Apartment** | Thirty-three-view sequence and individual page | Spatial/environment CGI study; preserve as one work/sequence |
| **Bloody / Bloody 2** | Two named latest-CGI image records | Keep as distinct image studies unless source files prove they are variants of one piece |
| **CG / 3D Design Archive** | Towny, Gaika, Drema, Swirl, Neuron Brain and related named images | Design/study archive; identify each source file and date |
| **CG Design / Online Shop** | Ten object/product renderings | Applied object-design study; context and client status unresolved |
| **Album Covers Archive** | 21 cover-design files | Applied visual design, linked to the corresponding music releases |
| **Logo Archive** | 25 logo files | Identity/graphic design archive, not a single artwork |
| **EWP Project / Presentation Archive** | Fifteen presentation/production stills in the image inventory | Process/documentation material belonging to EWP, not a second standalone film |

The current website has a separate `cgi.html` archive page, but the old category-level page has only two image references and little context. The two individual studies with full sequences are better documented than the category page.

---

## 6. Moving image, experimental film and video art

The following table contains public archive records tagged as video or animation but not additionally tagged `art`. Some are clearly film/video works; others are music-video or synthetic-voice works. That distinction must remain visible in the public index.

| Year | Work | Archive ID | Medium tags | Archive status | Existing description / evidence |
|---|---|---|---|---|---|
| 2023 | **EWP Project** | `ewp-project` | animation, cgi | confirmed | CGI animated short about a demon in human form returning to his hometown. Ilya Minin (Eli) directed and wrote the 2023 film; a 10-minute Festival Cut was published online in 2026. |
| 2022 | **Bogorodskoe** | `bogorodskoe` | animation | legacy | Experimental short film and comedy series about Bogorodskoye, created with Yulia Baranyuk in 2022. The project reconstructs local history through performance, theatre, music, dancing, fairgr |
| 2025 | **The Last Day of Kasane Teto** | `the-last-day-of-kasane-teto` | animation, video, vocal | documented | Experimental animated short featuring Kasane Teto. Ilya Minin (Eli) is credited with animation and music-video direction. |
| 2025 | **Triple Baka** | `triple-baka` | animation, video, vocal | confirmed | Animation / music-video record. |
| 2020s | **Antokolskyj** | `antokolskyj` | animation, cgi, video | confirmed | Historical Blender animation created with Anna Yuytova for GRIG Film. |
| 2020s | **Pleiir** | `pleiir` | video, animation, cgi | confirmed | Audiovisual clip; Ilya Minin (Eli) credited as director, animator and technical artist. |
| 2026 | **VIDEODROME screening trace** | `videodrome` | documentation, video | documented | Screening record listing The Last Day of Kasane Teto. |
| 2026 | **山は覚えている / The Mountain Remembers** | `mountain-remembers` | video, audio, vocal | confirmed | Experimental audiovisual work assembled from video and field recordings made during a journey through Mount Fuji, the Fuji Five Lakes, Aokigahara and Lake Saiko. Vocals use Akane Iirai, Euge |
| 2026 | **二十歳 / In Her 20-s** | `in-her-20s` | video, audio, vocal | confirmed | Original UTAU song and video featuring Akane Iirai. The montage uses hospital and ambulance imagery, two moons, medication, red-throat imagery and fragmented voices. |
| 2026 | **子供の空 / Child's Sky** | `childs-sky` | video, audio, vocal | confirmed | Original UTAU song and video featuring Kasane Teto and Akane Iirai. Its video includes images of wind, fire, butterflies, abandoned paths and a white trunk rising from a river. |
| 2026 | **だれかの声 / Someone's Voice** | `someones-voice` | audio, video, vocal | confirmed | Original UTAU work about a voice inside the head that begins to feel more real than the speaker. |
| 2026 | **しあわせがこわい / I'm Afraid of Happiness** | `afraid-of-happiness` | audio, video, vocal | confirmed | Original UTAU song featuring Eugene. Its source description places the song in the Forest of White Bells and names recurring images of fox footprints, bells, birds, red fruit and moonlight. |
| 2026 | **Fighting Postmodernism** | `fighting-postmodernism` | video | confirmed | A 1:42 audiovisual retrospective tracing the development of an eli_lab project about finding meaning in chaos. Five short anniversary edits dedicated to Basil Ivanov were published alongside |
| 2025 | **かごめかごめ / Kagome Kagome** | `kagome-kagome` | audio, video, vocal | confirmed | Experimental UTAU arrangement of the traditional Japanese children's game song, performed by Iirai. The track began as a technical demonstration of the voicebank and was retuned with Eikton. |
| 2025 | **Get Hit Below** | `get-hit-below` | video, audio, vocal | confirmed | Kasane Teto Synthesizer V work credited to geztålt × Ilya Minin (Eli). |
| 2025 | **Fukkireta / 吹っ切れた** | `fukkireta` | video, audio, vocal | confirmed | geztålt / Kasane Teto music-video and karaoke-version cluster. |
| 2025 | **Pjesma pro Ljubov** | `pjesma-pro-ljubov` | video, audio | confirmed | Experimental geztålt music video made with mixed-media collage, cut-up editing, Dada techniques and Gestalt associations. The published source lists Medžuslovjansky (Interslavic) as the lang |
| 2022 | **Taming the Serpent** | `taming-the-serpent` | performance, video | confirmed | Collaborative performance by Julia Baranyuk and Ilya Minin (Eli), recorded at Winzavod in 2022. |
| 2024 | **Showreel 2024** | `showreel-2024` | video, cgi, animation | confirmed | Artist showreel presenting contemporary-art, CG and moving-image practice. |
| 2024 | **Mudak** | `mudak` | video, audio, vocal | confirmed | geztålt / Kasane Teto music-video cluster. |
| 2024 | **Dymohod** | `dymohod` | video, audio, vocal | confirmed | Kasane Teto music video credited to geztålt. |
| 2023 | **Agonal Machines** | `agonal-machines` | performance, video, audio | confirmed | Video documentation of Agonal Machines performances at Lachesis, Moscow, including geztålt and other performers. |
| 2022 | **Enlightenment I** | `enlightenment-i` | video, audio | confirmed | geztålt video/audio work titled Enlightenment I. |
| 2022 | **Ритуал для Большого Холодильника / Ritual for the Big Refrigerator** | `ritual-big-fridge` | video, performance | confirmed | Experimental ritual video centered on the refrigerator as a strange household deity. |
| 2022 | **Evocation Turtur — The Great Turtle Summoning Ritual** | `evocation-turtur` | video, performance | confirmed | Nine-stage experimental ritual/performance recorded in Moscow on 28 July 2022. Julia Baranyuk, Ilya Minin (Eli) and Ekaterina Vlasova are credited as performers; the work centres on a summon |
| 2022 | **Who is Vova Lilo? The Myth of a Man** | `who-is-vova-lilo` | video | confirmed | Mockumentary about Vova Lilo, a figure of the St. Petersburg underground known through stories and testimonies. It follows details such as a mushroom wife and an avoska bag of potatoes, but  |
| 2020 | **estetish tape** | `estetish-tape` | audio, video | confirmed | Lab ADAMS MACHINE tape-oriented work tagged sampling, hauntology, tape mixing and minimalism. |
| 2020 | **balance 2020** | `balance-2020` | audio, video | confirmed | ELIAS ADAMS work associated with BEZDNA and an ambient / drone / techno / noise palette. |
| 2019 | **receiver** | `receiver-2019` | audio, video | confirmed | ELIAS ADAMS release / clip associated with Lab ADAMS MACHINE and the Patanormal project. |
| 2019 | **REBIRTH** | `rebirth` | video, cgi, audio | confirmed | ELIAS ADAMS debut short film exploring cycles of transformation through abstract digital aesthetics. |
| 2019 | **arctic** | `arctic-2019` | audio, video | confirmed | ELIAS ADAMS music/video sequence inspired by new-age visual albums and videotapes. |
| 2019 | **FRR** | `frr` | video, audio | confirmed | ELIAS ADAMS experimental audiovisual work. |
| 2019 | **PTICESS** | `pticess` | video, audio | confirmed | ELIAS ADAMS experimental video work. |
| 2018 | **1nsects** | `insects-2018` | audio, video | confirmed | ELIAS ADAMS single released through BAOS. |
| 2018 | **Idiopathic (with age-dependent debut)** | `idiopathic` | audio, video | confirmed | ELIAS ADAMS release/clip associated with Brain Activity in Order to the Sky. |
| 2026 | **Ain't No Sunshine** | `aint-no-sunshine` | video, audio, vocal | confirmed | Bill Withers cover arranged by Ilya Minin (Eli), with Kasane Teto on vocals and an accompanying experimental music video. |
| 2020s | **Geztålt** | `geztalt` | audio, video, performance | confirmed | Collaborative project / alliance exploring cultural forms through wordplay, sound performances, media content, introspection, imitation and simulation. |
| 2019–present | **Daly Syndrome** | `daly-syndrome` | animation, video, audio, cgi | confirmed | Full-length animated psychological-horror film in development. It follows Tobias after he encounters an audiovirus known as Daly Syndrome; the screenplay moves between domestic and public sp |
| 2022 | **Весенняя Сказка / Spring Story** | `spring-story` | video | documented | YouTube work presented by the old video-art interface under the generic label “Abstract Shapes Animation.” |
| 2021 | **Зимняя Сказка / Winter Story** | `winter-story` | video | documented | YouTube work presented by the old video-art interface under the generic label “Glitch Art Experiment.” |
| 2026 | **eli_lab MV TITLER** | `eli-lab-mv-titler` | software, video, typography | documented | Dependency-free browser tool for generating animated Japanese subtitle typography from SRT/SBV timing and text. |
| 2026 | **Kasane Teto's 2026 Manifesto** | `teto-2026-manifesto` | video, audio, vocal | confirmed | Satirical New Year's address delivered in Kasane Teto's voice. Framed as a fictional political speech, it looks back on 2025 and addresses UTAU, vocal synthesis and online communities. |
| 2024 | **linearna zaležnosť** | `linearna-zaležnost` | audio, video | documented | Experimental music video by Ilya Minin (Eli), released in 2024. Ivan Netkachev is credited as the model. |
| 2022 | **Trurly Fierndship** | `trurly-fierndship` | audio, video | documented | 2022 geztålt official music video on friendship and the misunderstandings that come with it. |
| 2018 | **35** | `thirty-five-elias-adams` | audio, video | documented | ELIAS ADAMS ambient / experimental release from the R11Я album context, published through BAOS in 2018. The source describes it as analogue-leaning experimental ambient material from Helsing |
| 2018 | **HEHD (High End Hard Dead)** | `hehd` | audio, video | documented | ELIAS ADAMS track from the album HEHD (The First Place For You), released through BAOS in 2018. The source classifies the work as ambient, experimental and analogue. |
| 2018 | **m3adows** | `m3adows` | audio, video | documented | ELIAS ADAMS single released through BAOS in Helsingborg in 2018. The source tags it as ambient, experimental and analogue material. |

### 6.1 Video-art works that currently sit inside the broad `art` classification

These should be visible in Video Art / Moving Image as well as in the general work search:

- *Male Depression* (2022): collaborative video art with sasha e b; video by Ilya, audio by sasha e b.
- *Greater Than Lesser* (2024): minimalist video art around “to see less is to love less.”
- *Industrial Sanitation and Occupational Hygiene* (2022): cut-up / Dada / collage video.
- *W* (2022): early web-archive video collage.
- *Баронъ* and *Бессоница / Insomnia* (2022): experimental film/video framed through digital folklore.
- *Found Tape* (2020): fictional found-media / cursed cassette work.
- *nature* (2019): video art structured around Japanese haiku.
- *Эффект Кулешовой / Kuleshov Effect* (2022): collaborative video work with Varvara Kuleshova, filmed in the Fund SFERA exhibition context.
- *Овощи / Vegetables* (2023): experimental audiovisual collaboration with Igor Yanovsky.
- *Serval Man* (2024): short reel; editing credit is recorded, but do not treat it as a major authored artwork without more context.
- *Tetopocalypsis* (2025): experimental gallery/video-art work. Keep in video art, not just animation or vocal-media directories.
- *Six Yokai of Mount Fuji* (2026): fictional yokai documentary made in Japan in the style of folklore broadcast/educational television.

### 6.2 Long-form and collaborative moving-image records

- **EWP Project:** 2023 CGI animated film, later prepared as a ten-minute Festival Cut in 2026. It has a production repository and fifteen presentation stills. The film and its presentation archive are related records, not two independent films.
- **Daly Syndrome:** long-form psychological-horror animation in development since 2019. It should be labelled ongoing/in development, not presented as a finished film. The old website page has generic crew boilerplate; use project-specific production evidence instead.
- **Bogorodskoe:** experimental video-comedy series and local-history reconstruction with Yulia Baranyuk. The Moscow gallery's programme corroborates both a screening/artist talk and a performative improvisation titled “Bogorodskie dances” by Minin and Baranyuk. This is a cross-media collaboration, not only an animation.
- **Antokolskyj:** historical Blender animation with Anna Yuytova for GRIG Film; classify as commissioned/collaborative production.
- **Pleiir:** audiovisual clip with director/animator/technical-artist credit; keep in collaborative moving image.
- **The Mountain Remembers:** 2026 audiovisual work using video and field recordings from Mount Fuji, the Fuji Five Lakes, Aokigahara and Lake Saiko. Synthetic voices are a medium component; the work itself is a field-based audiovisual piece.
- **Six Yokai of Mount Fuji:** related to the Japan/folklore research branch, but separate from The Mountain Remembers. It is a fictional documentary, not a field-recording documentary.

---

## 7. Performance, exhibition and event records

Performance records are an important part of the practice, but the current website has no usable performance/exhibition directory. The table below preserves the distinction between a work, an event, a collaboration and documentation.

| Year | Record | Archive ID | Medium tags | Archive status | Current description |
|---|---|---|---|---|---|
| 2021 | **Live in One Gog Center** | `live-one-gog` | audio, performance | documented | Live sound / performance record present in the Bandcamp discography. |
| 2022 | **Taming the Serpent** | `taming-the-serpent` | performance, video | confirmed | Collaborative performance by Julia Baranyuk and Ilya Minin (Eli), recorded at Winzavod in 2022. |
| 2023 | **Agonal Machines** | `agonal-machines` | performance, video, audio | confirmed | Video documentation of Agonal Machines performances at Lachesis, Moscow, including geztålt and other performers. |
| 2022 | **Ритуал для Большого Холодильника / Ritual for the Big Refrigerator** | `ritual-big-fridge` | video, performance | confirmed | Experimental ritual video centered on the refrigerator as a strange household deity. |
| 2022 | **Evocation Turtur — The Great Turtle Summoning Ritual** | `evocation-turtur` | video, performance | confirmed | Nine-stage experimental ritual/performance recorded in Moscow on 28 July 2022. Julia Baranyuk, Ilya Minin (Eli) and Ekaterina Vlasova are credited as performers; the work centres on a summon |
| 2026 | **Переизобретая панк / Re-inventing Punk** | `pereizobretenie-punk` | art, performance, interactive, video | documented | Group exhibition at artist-run-space KУПЕ 23. Ilya Minin is listed as a participant and as a performer in the parallel program with an algorithmic-electronics live set. |
| 2018 | **PPP performance** | `ppp-2018` | performance, audio | documented | Performance with acoustic and electronic sound sources. |
| 2019 | **MUSE performance** | `muse-2019` | performance, audio | documented | Performance with acoustic and electronic sound sources. |
| 2021 | **UGOL real-time visual programming** | `ugol-visual-programming` | performance, interactive | documented | Performance using real-time visual programming at UGOL gallery. |
| 2021 | **Telegraph. Kinetic coding of the expected signal** | `telegraph-kinetic-coding` | performance, interactive, audio | documented | Performance in the Open Collection / Waiting Horizon context of the Polytechnic Museum. |
| 2021 | **System S3** | `system-s3` | performance, audio | documented | Performance at Gallery Khodynka for the Frequency 2.0 exhibition. |
| 2021 | **Memory of Touch** | `memory-of-touch` | performance, audio | documented | Performance at Gallery Bogorodskoye for the Dacha as I see it exhibition. |
| 2021 | **ASC Museum eight-channel audio capsule** | `asc-eight-channel` | performance, audio | documented | Participation in the audio program of the ASC Museum eight-channel audio capsule. |
| 2021 | **Holidays SA)) / 2021** | `holidays-sa-2021` | performance, audio | documented | Participation in a concert of multichannel audio improvisations and a later conceptual multichannel audio program. |
| 2021 | **REDD experimental music festival** | `redd-2021` | performance, audio | documented | Participation in an experimental music festival. |
| 2021 | **SMOLES** | `smoles-2021` | performance, audio | documented | Participation in the SMOLES concert. |
| 2022 | **Meatpacking Biennale / Part 1** | `meatpacking-part-1` | performance, art, video | documented | Performance/exhibition record with an associated video document and a set of four Untitled acrylic/canvas works. |
| 2022 | **Meatpacking Biennale / Part 2** | `meatpacking-part-2` | performance, audio | documented | Second Meatpacking Biennale performance record, documented in the historical CV/archive. |
| 2014 | **Concert at LA** | `concert-at-la-2014` | performance, audio | legacy | Historical live-event record preserved in the old eli_lab site; details are incomplete. |
| 2023 | **Peredelano Conf lecture / generative systems** | `peredelano-conf-2023` | performance, software | documented | Lecture and masterclass for IT specialists on generative systems in Max/MSP and Pure Data. |
| 2023 | **Moscow State University / Sound Art & generative systems** | `msu-sound-art-lecture-2023` | performance, audio | documented | Lecture on Sound Art and generative systems for students of the Faculty of Philosophy. |
| 2020s | **Geztålt** | `geztalt` | audio, video, performance | confirmed | Collaborative project / alliance exploring cultural forms through wordplay, sound performances, media content, introspection, imitation and simulation. |
| 2026 | **Re-Punk / Re-Punk Room** | `re-punk` | art, video, interactive, performance | documented | Ilya Minin's Re-Punk contribution to the Переизобретая панк exhibition: repetition and variation, especially repeated drawings of Kasane Teto, paired with an immersive screen/projector setup |
| 2026 | **PARALLEL VIENNA 2026 — Alexander Zaloopin / Live Performance** | `parallel-vienna-alexander-zaloopin` | performance, audio, exhibition | documented | Alexander Zaloopin live performance at PARALLEL VIENNA 2026: 12.09.2026, 18:00, outside. |

### 7.1 Exhibition and authorship notes

- **Refuge (2022)** is a collaborative installation by Sergey Bratkov and Rodchenko School students including Ilya Minin, Asya Melnikova, Igor Yanovsky and others. KOHTA's exhibition documentation identifies the work as an installation with digital photographs, surveillance-camera footage and students' written dreams. Do not list it as a solo Minin installation.
- **Meatpacking Biennale Parts 1 and 2 (2022)** are separate event/performance records. Part 1's page also displays four Untitled acrylic/canvas works. Link the event to those works; do not duplicate the event as four artworks or collapse Part 2 into Part 1.
- **Taming the Serpent (2022)** is a collaborative performance with Julia Baranyuk, recorded at Winzavod.
- **PATTERN (2021)** is a group exhibition record, not a standalone work by Minin.
- **Telegraph**, **System S3**, **Memory of Touch**, **UGOL**, **Holidays SA))**, **REDD**, **SMOLES**, **PPP** and **MUSE** belong in a dated performance/participation chronology. Their event context must not be rewritten as a series of independent art objects.
- **Aibolit (2024–2025)** is a joint exhibition/presentation with sasha e b at Gallery Borey, not a solo work.
- **Re-Punk / Re-Punk Room (2026)** is both an exhibition contribution and an interactive/live-coding performance. The repeated drawings, projected environment and performance should be related parts of one project.
- The two **PARALLEL VIENNA 2026** archive entries for Alexander Zaloopin and Oleg Ustinov describe other participants' event roles. They should not appear in Minin's own selected artworks. The separate exhibition identity/print-design record needs its own primary evidence before being promoted.
- **Concert at LA** is marked legacy in the archive and dated 2014. The old HTML page contains credits but does not establish enough event context to turn it into a featured work.

---

## 8. Sound and music as artistic practice

This section is deliberately sound-first rather than software-first. The archive has 74 records tagged audio, but many overlap with video, performance and synthetic voice. A release should not be turned into a separate “project” merely because it has a separate Bandcamp or YouTube row.

### 8.1 Audio-only archive records

| Year | Work | Archive ID | Status | Existing description |
|---|---|---|---|---|
| 2023 | **Lab Announcement 3** | `lab-announcement-3` | audio | documented | Electroacoustic release described with analogue instrumentation, processed field recordings, microchromatics and granular synthesis. |
| 2026 | **Blue Neon** | `blue-neon` | audio | candidate | Current jazz / vocal-synth project in development for the new album. |
| 2026 | **NO ONE IS LISTENING** | `no-one-is-listening` | audio | candidate | Current jazz / vocal-synth project in development. |
| 2018 | **Magic Orgy** | `magic-orgy` | audio | documented | Digital album by Ilya Minin (Eli). |
| 2019 | **Teqcnuilogiogistie** | `teqcnuilogiogistie` | audio | documented | Digital album by Ilya Minin (Eli). |
| 2022 | **Epäorgaanisten Rakenteiden Kierrätys** | `eporgaanisten-rakenteiden-kierratys` | audio | documented | Retrospective of a semi-hermetic autobiographical narrative; electroacoustic work with non-linear mood shifts. Cover/design by Romaner. |
| 2025 | **ᏒᚣᚺᚺᚣJᚣ ᚹᛠᚣᛢᛈꖾᛕᚣ** | `geztalt-j-2025` | audio | documented | Digital album by geztålt. |
| 2025 | **人刄厂刄山长刄** | `geztalt-person-2025` | audio | documented | Digital album by geztålt. |
| 2025 | **ΔҒϮΩϷΔϮΙ** | `geztalt-delta-2025` | audio | documented | Digital album by geztålt. |
| 2025 | **ᖘĬᙏꗞᙁ OST** | `geztalt-ost-2025` | audio | documented | Digital album by geztålt; released January 20, 2025. |
| 2025 | **ᛔㄖ㇄丂⼕廾㠪乃𝓝ㄚ丿 ለቴር** | `geztalt-other-2025` | audio | documented | Digital album by geztålt visible in the current Bandcamp catalogue. |
| legacy | **unreleased sound: red box** | `red-box` | audio | documented | Unreleased sound record visible in the current Bandcamp catalogue. |
| 2021 | **life in one second** | `life-in-one-second` | audio | documented | Digital release; Bandcamp contains the track “feg rune 432.” |
| legacy | **Redux To The Breath - Part 2** | `redux-to-the-breath-2` | audio | documented | Digital release visible in the current Bandcamp catalogue. |
| legacy | **rakkaani** | `rakkaani` | audio | documented | Digital release visible in the current Bandcamp catalogue. |
| legacy | **amp** | `amp` | audio | documented | Digital release visible in the current Bandcamp catalogue. |
| legacy | **patanormal** | `patanormal` | audio | documented | Digital release visible in the current Bandcamp catalogue. |
| legacy | **Bad Kase of Indiscretion** | `bad-kase-of-indiscretion` | audio | documented | Digital release visible in the current Bandcamp catalogue. |
| 2026 | **ヴァレラおじいちゃんへ の音楽集** | `valera-grandpa-music` | audio | documented | Digital release currently listed in the Bandcamp discography. |
| 2021 | **Captured Bodies and Their Surroundings / soundtrack** | `captured-bodies-soundtrack` | audio | documented | Soundtrack for Natalia Nikulenkova's mixed-media/video diploma project, Captured Bodies and Their Surroundings. |

### 8.2 Sound-first clusters worth editorial treatment

- **Geztålt:** a collaborative project/alliance combining wordplay, sound performances, media, imitation, simulation and cultural forms. Its 2025 Bandcamp releases belong under one project-level entry with individual releases as child records.
- **ELIAS ADAMS historical catalogue:** retain the earlier name as historical publishing identity, with release-level links and dates where supported. Do not split each old audio/video upload into a disconnected portfolio project.
- **Epäorgaanisten Rakenteiden Kierrätys (2022):** autobiographical electroacoustic work with non-linear mood shifts; cover/design credit to Romaner.
- **Lab Announcement 3 (2023):** electroacoustic release described through analogue instrumentation, processed field recordings, microchromatics and granular synthesis.
- **Live / multichannel performance:** Live in One Gog Center, ASC eight-channel audio capsule, Holidays SA)), System S3 and other event records belong in sound/performance.
- **Synthetic-voice songs:** *In Her 20-s*, *Child's Sky*, *Someone's Voice*, *I'm Afraid of Happiness*, *Kagome Kagome*, *The Mountain Remembers* and other voice-led pieces should be indexed as audiovisual/sound works. UTAU is a production medium/voice source, not the primary public-facing genre or the overall description of the artist.

The Bandcamp artist page is useful for release-level evidence and current discography, but its generic biography should not replace a project-specific artist statement.

---

## 9. Interactive, game and archive-based works

These works belong in the artist index where their conceptual and experiential role is explicit. They should not be promoted merely because they are repositories or software projects.

| Work | Archive classification | Artistic relevance / current issue |
|---|---|---|
| **JIHANKI** | interactive / archive / fieldwork | A vending-machine-based memory archive originating during the SAIKONEON stay near Lake Saiko. It connects photography, sound, video, documents, fieldwork and fictional/liminal world-building. Present it as an archive-based interactive artwork, not only a website/software project. |
| **Sleepdom** | game / art-house | Described in the archive as an art-house immersive-sim action game. Needs its own project-specific statement and selected media. |
| **Metaliminal** | experimental game | Historical game trace; the linked repository currently has only a gitignore. Keep as a legacy/candidate game until project materials are recovered. |
| **Desolation Odissey / Desolation Odyssey** | experimental game | The archive record is a candidate and has an unresolved spelling variant. The old pages share generic liminal-world text with other game pages. |
| **Elysium** | game | Historical site page; project-specific details are incomplete. |
| **Night Mafia** | game | Existing archive status is candidate; old page text is placeholder-level. |
| **Gonki i Tochka** | collaborative game | Low-poly Unity arcade racing game with Mikhail Tenkovsky and Artyom Merkushev. Keep as a collaborative game record rather than an Eli-only work. |
| **Assembly Line Challenge** | game prototype | Abandoned Unreal prototype about assembling PCs on a conveyor belt. Archive it as a prototype, not a completed release. |
| **Belial** | sound-art instrument / live system | Max/MSP system for live computer music, sound processing and performance. It is relevant as an artistic instrument, but should sit under sound practice or tools, not displace the artworks. |

**Private boundary:** WHO IS ELI?, Song Creator, Vocaloid Jazz Album and other records marked private remain excluded from the public catalogue until explicitly cleared.

---

## 10. Website coverage and canonical-ID reconciliation

The current website's `data/public-works.mjs` contains 41 work IDs. The archive contains 156 records, of which 151 are public. Only 21 website IDs match archive IDs exactly.

This is a **canonical data-linking problem**, not proof that every unmatched archive work is absent from the website. Some website pages are series hubs, aliases, old NXT pages or event records; some archive records have no current website page.

### 10.1 Site IDs that need a reviewed crosswalk

| Website ID | Archive candidate / interpretation | Decision |
|---|---|---|
| `last-day-kasane-teto` | `the-last-day-of-kasane-teto` | Strong title match; adopt one canonical ID and retain the old one as alias |
| `yama-ha-oboeteiru` | `mountain-remembers` | Strong Japanese/English title match; link as one work |
| `shiawase-ga-kowai` | `afraid-of-happiness` | Strong title translation match; archive alias layer should own it |
| `inorganic-structures-recycling` | `eporgaanisten-rakenteiden-kierratys` | Strong translated-title match |
| `desolation-odyssey` | `desolation-odissey` | Likely spelling variant, but both remain candidate; human confirmation required |
| `jewish-gift-archive` | `jewish-gift` | Strong title match; one series record |
| `painting-archive` | `painting-studies-2022` | Strong title/contents match; Head 1–3 remain children |
| `mixed-technique-archive` | `mixed-technique-2022` | Strong title match; preserve the seven-part Anthology subseries |
| `single-photographs` | `single-photos-2021-22` | Strong title/date match; reconcile 13 displayed vs 18 indexed assets |
| `portraits` | `portraits-2020` | Strong title/year match |
| `unreal` | `unreal-2020` | Strong title/year match |
| `concert-at-la` | `concert-at-la-2014` | Strong title match; event details remain legacy |
| `pacansky-ballet` | `pacanbalet` | Strong transliteration match; verify date and possible title reuse |
| `meatpacking-biennale-part-1` | `meatpacking-part-1` | Strong title match; event record, linked to four displayed artworks |
| `geztalt-interview` | likely a Geztålt interview/document | Treat as a document/relation unless evidence supports a standalone work |
| `eli-audio` / `tanerlach` | music index / possible alias or navigation stub | Archive audit already identifies overlap; do not keep both as separate work records without evidence |
| `autoportrait` | separate four-image digital portrait page; possible relation to Portraits | Compare images; decide whether separate study or a child item |
| `installations-archive` | category/series page containing No Skin | Directory record, not an artwork |
| `outsider` | no same-ID archive record found | Recover source, decide whether project is distinct and whether it belongs in the public canon |

The remaining exact matches are already shared by the two manifests. Do not create new IDs for the title variants above before this crosswalk has been reviewed.

### 10.2 Missing or underfilled site sections

The following existing website pages need content indexing, not a new visual design:

- `html/extra/performances.html`: no readable event list.
- `html/extra/exhibitions.html`: no readable exhibition list.
- `html/extra/videoart.html`: no readable video-art index.
- `html/extra/live_events.html`: no readable event list.
- `html/extra/art_practice/photoseries.html`: six image references but no readable H1 or series descriptions.
- `html/extra/art_practice/installations.html`: image references but no readable work list.
- `html/extra/art_practice/cgi.html`: only a sparse category page; the two detailed CGI sequences live on separate subpages.
- `html/extra/art_practice/single_photos.html`: thirteen displayed images with empty H1; five assets in the image cluster are not displayed.
- Several photography child pages have empty H1 elements and Windows-style image paths; see §4.2.

The existing `html/projects/artwork.html`, `html/projects/cgi.html` and Art Practice routes should keep their current NXT/Bootstrap layout. Their editorial content should be populated from the canonical work/series data, not reimplemented as bespoke page types.

---

## 11. Misclassification and structural corrections

| Current issue | Correct interpretation |
|---|---|
| Software / UTAU dominates homepage identity | Treat tools and voicebanks as methods or a secondary index. Lead with visual, physical, moving-image, sound-art and performance works. |
| Every release or upload becomes a separate project | Use parent project/album/series records and child release/video variants. Preserve YouTube rows as sources. |
| `Serial Experiments Lens`, Set 1 and Uncanny Bar appear as peers | Make Serial Experiments Lens the parent; Set 1 and Uncanny Bar are child series. |
| Portraits / Autoportrait overlap | Compare the four digital Portrait images with the Autoportrait item in Portraits before deciding whether they are the same work. |
| Mixed Technique and Anthology of Black Humor | One parent project with two identifiable image groups: three studies and seven photo collages. |
| 3D Essentials and Semi-Spatial Apartment treated as standalone “projects” without context | Label as CGI/environment study series; don't inflate individual renders into separate works. |
| Album covers, logos and Online Shop imagery are tagged as `art` | Preserve them, but move to Applied Visual Design / Design Archive unless original authorship/client context supports a different classification. |
| Refuge might be mistaken for a solo Minin work | Preserve co-authorship with Sergey Bratkov and the named Rodchenko School collaborators. |
| Meatpacking event and Untitled canvases are mixed | Separate event record from the four artworks and link them. |
| Parallel Vienna participant records are in Minin's work list | Keep other artists' performances/statements as event relations, not Minin's own artworks. |
| Geztålt albums are separate records without a shared project context | Geztålt is the parent collaborative project; albums, tracks, videos and performances are child works/relations. |
| Candidate social posts are listed like completed work | Keep candidates in research staging until title, image, date, medium and public status are confirmed. |

### Candidate-only records — do not feature yet

- FROW
- オポッサム
- エリからエリーへの誕生日プレゼント
- Gift work for SAINT SIN
- Kasane Teto Character Studies
- Blue Neon
- NO ONE IS LISTENING
- Desolation Odissey
- Elysium
- Metaliminal
- Night Mafia

The existing archive correctly marks these as candidate or legacy. Retain that uncertainty.

---

## 12. The artistic vector supported by the works

This is an editorial synthesis, not a statement quoted from every individual record.

### 12.1 Transformation and material

The physical work repeatedly turns ordinary materials into carriers of altered meaning: canvas, paper, plastic, lamp light, found objects, photographic surfaces and collage. The VLADEY record for *Untitled 3* is especially important because Minin describes abstraction as a form of code or accelerated notation, using strokes, forms and colour transitions to record information.

### 12.2 Unstable image and perception

Photography and moving image share a concern with how an image is produced and read: optics, binoculars as lenses, macro photography, montage, cut-up collage, CGI, perspective, synthetic imagery and deliberately incomplete documentation.

### 12.3 Memory, identity and constructed realities

EWP, Bogorodskoe, Daly Syndrome, Found Tape, The Mountain Remembers, the Japanese folklore branch and several experimental videos reconstruct places, narratives or identities instead of simply documenting them.

### 12.4 Everyday space becoming uncanny

Domestic objects and infrastructures recur as fictional or ritual systems: No Skin, Ritual for the Big Refrigerator, Evocation Turtur, JIHANKI, Found Tape and the liminal game family.

### 12.5 Collective authorship and event context

A substantial share of the work is made through collaborators, performance situations, exhibitions and shared production. These relations are part of the artwork record, not footer credits.

**Working artist description for editorial use:** a multidisciplinary artist working across image, material, photography, moving image, sound and constructed environments, with recurring investigations into transformation, perception, memory, identity and the uncanny. This is a provisional synthesis; it should not replace a first-person statement without the artist's approval.

---

## 13. Feature priority for the existing portfolio

This is a content priority, not a visual redesign recommendation.

### Priority A — works that should anchor the artist-first presentation

1. **No Skin (2022)** — physical object/installation plus text; clearly documented on the old site.
2. **Untitled 3 (2022)** — painting with a strong first-person statement about abstraction as code.
3. **Serial Experiments Lens (2021–2023)** — substantial photographic/image-research series with child collections.
4. **Mixed Technique / Anthology of Black Humor (2022)** — clear material and process information, ten image records.
5. **EWP Project (2023; Festival Cut 2026)** — major moving-image work with production archive.
6. **Bogorodskoe (2022)** — independently corroborated moving-image, artist-talk and performance collaboration.
7. **Refuge (2022)** — important collaborative installation with external institutional documentation; authorship must be credited accurately.
8. **The Mountain Remembers (2026)** and **Six Yokai of Mount Fuji (2026)** — important contemporary field/folklore audiovisual branch, kept as two distinct works.
9. **Meatpacking Biennale Parts 1–2 (2022)** — performance/exhibition with four associated Untitled canvas works.
10. **Geztålt** — significant collaborative sound/performance identity, presented as a project rather than a tool.

### Priority B — strong secondary works/series

- Head 1–3 (2022)
- A Gift to a Jewish Fund (2022)
- Portraits (2020)
- Unreal (2020)
- Uncanny Bar (2023)
- London Hello
- Orthofuture
- Пацанский балет / Pacanbalet
- Single Photos (2021–2022)
- 3D Essentials (2020–2021)
- Semi-Spatial Apartment
- Taming the Serpent (2022)
- Kuleshov Effect (2022)
- Greater Than Lesser (2024)
- Industrial Sanitation and Occupational Hygiene (2022)
- Re-Punk / Re-Punk Room (2026)
- Aibolit (2024–2025)

### Priority C — retain as a visible archive, not homepage lead material

- historical ELIAS ADAMS release catalogue
- individual Geztålt album releases and alternate cuts
- music videos built around synthetic voices
- applied CG design, logos and album covers
- game prototypes and legacy game pages
- production tools, pipelines, voicebanks and generative software

They remain part of the artist's practice and history. Their placement should support the artwork catalogue rather than displace it.

---

## 14. NXT-compatible content model

Do not create a bespoke page design for every work. Continue using the existing NXT template system and make the **record type** determine which fields are populated.

| NXT record type | Required content fields | Reuse rule |
|---|---|---|
| Single artwork | Title, year/date, medium/material, description, selected images, source | One work page; keep alternate views as images |
| Series | Series title, date range, series statement, ordered child items, selected/contact-sheet images | One parent page plus reusable child record layout |
| Film / video | Title, year, format/duration, synopsis, role, credits, stills, screening relations | One work record; festival cuts/teasers are variants |
| Performance | Event/title, date, venue, collaborators, action/format, documentation | Event is distinct from any artworks produced or shown |
| Exhibition / installation | Exhibition, venue/date, installation description, artist list, constituent works, documentation | Link each artist's work and each event; don't duplicate works |
| Sound release | Release/track title, year/date, project, credits, format, audio/artwork links | Album is parent; tracks/alternate videos are children |
| Applied design archive | Client/project or personal-study status, brief, deliverables, date, source images | Keep distinct from the fine-art catalogue |
| Archive / interactive work | Concept, source materials, interactions, fieldwork, media, chronology | Treat as an artwork/system, not merely software documentation |

This keeps the site modular: the page shell, typography, navigation, grids and responsive rules remain shared. Content depth changes by record type, not by inventing a new visual component for each project.

---

## 15. Next verification queue

### Human confirmation required

1. Are the four `Autoportrait` digital images a separate series from the Autoportrait photograph inside *Portraits*?
2. What are the correct years for London Hello, Orthofuture and Пацанский балет?
3. Does the title Пацанский балет refer only to the photographic series in the current website, or are there separate works under the same title?
4. What are the missing ten Uncanny Bar files relative to the 23 displayed images?
5. Which five Single Photos assets are not among the 13 named/displayed images?
6. Are the three Mixed Technique studies and seven Anthology of Black Humor collages one project with two sections, or two related works?
7. Is Parallel Vienna identity/print an authored Minin project, and what are the source files/credits?
8. What is the accurate year and event context for Concert at LA?
9. Is Outsider a distinct authored game, a collaboration or an old placeholder page?
10. Which cover/logo/CG design files are personal works, commissions or anonymous historical studies?

### Archival work required

- Match the 595 image assets to canonical work IDs and specific image roles.
- Populate selected media in `data/media.json`; keep source originals untouched.
- Link the 126 YouTube rows to canonical work IDs or mark them source-only.
- Resolve the 47 source-only YouTube rows and the six repeated title groups documented in `research/audit/duplicates.md`.
- Add missing exhibition/performance/video-art records to the public directory manifest only after their source and authorship are verified.
- Repair the broken image references and empty headings on the existing photography NXT pages.
- Add first-person or project-specific descriptions only from source text or artist confirmation; do not use generic AI-generated summaries as facts.

---

## 16. Sources inspected

### Primary repository sources

- `eli_lab_official` — `dev`: existing HTML pages, image paths, NXT page structure, `data/public-works.mjs`, project directories and current public-work manifest.
- `eli_lab-archive` — `main`: `data/works.json`, `data/assets.json`, `data/media.json`, `data/dossiers.json`, `data/relations.json`, `data/aliases.json`, `Ilya-Minin-Eli.csv`, thematic research and existing audit files.

### Independent corroboration

- [VLADEY — Ilya Minin, Untitled 3 (2022)](https://vladey.net/ru/lot/9223): date, material, 200 × 150 cm dimensions and first-person commentary on abstract notation.
- [KOHTA — Sergei Bratkov: Harkova/Moskova](https://kohta.fi/exhibition/sergey-bratkov-harkova-moskova/): identifies Refuge as a collaborative installation by Bratkov and Rodchenko School students including Ilya Minin; describes photographs, surveillance-camera video and written dreams.
- [Bogorodskoe Gallery — Cultural Fresh #1](https://bogorodskoe.vzmoscow.ru/fresh1): lists the Bogorodskoe video-series screening/artist talk and “Bogorodskie dances” performance by Ilya Minin and Yulia Baranyuk.
- [Ilya Minin (Eli) — Bandcamp](https://eliasadams.bandcamp.com/): release-level catalogue and project context for sound/music.

### Scope limitations

- Social-source candidate records are not treated as completed works.
- A repository folder, image filename or YouTube title alone does not establish a work's meaning, authorship or publication permission.
- Some historical HTML pages repeat generic credits. Where project-specific provenance is available, it takes precedence.
- This inventory does not expose private work records or private client projects.

---

## Audit conclusion

The missing element is not another category or a new site aesthetic. It is the connection between **the existing works, their image series, their event histories and the archive's canonical records**.

The strongest artist-first portfolio can be assembled from material already present: physical objects and paintings, image experiments, photography, video art, film, collaborative installations, performance and sound. The main bottleneck is verifying series boundaries, reconciling IDs, selecting the correct images and giving each work a precise account of its medium, context and authorship.

Keep the current NXT system. Improve the records and the relationships inside it.
