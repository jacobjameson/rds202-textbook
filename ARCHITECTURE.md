# ARCHITECTURE.md
## Decision Science for Public Health — Interactive Textbook

**Last Updated:** February 2026
**Format:** Comprehensive system reference for LLM co-authors
**Status:** Active development

---

## 1. PROJECT OVERVIEW

### Metadata
- **Full Title:** Decision Science for Public Health — An Interactive Approach
- **Authors:** Sue Goldie & Jacob Jameson
- **Course Code:** RDS 202
- **Semester:** Spring (12-week course, 12 chapters)
- **Academic Level:** Graduate (health policy analysts, doctoral students)

### Project Philosophy
Decision science **IS** public health policy. This textbook embodies three core principles:

1. **Every concept connects to real clinical and policy decisions.** Abstract theory is ruthlessly eliminated. Students learn decision trees because they directly use them in screening policy, not as mathematical puzzles.

2. **Interactive, not decorative.** Users adjust parameters in real time and see how decisions change. No click-for-click-sake graphics. Every visualization answers a decision-maker's question.

3. **Static HTML for maximum portability.** Zero server dependencies. D3.js graphs export as SVG. Works offline. PDF-exportable. EPUB3-compatible. Can be loaded from a USB drive or archived forever.

### Source Materials
- **Canvas Export:** RDS 202 public course export (Spring 2025)
- **Content Volume:** 165 PDFs, 93 HTML pages, 46 quizzes, 12 DOCX lecture notes
- **Structure:** Organized by chapter, with lesson PDFs, slide decks, lecture notes, glossaries, and exam questions for each unit

### Use Cases for This Textbook
- **Primary:** Classroom reference for RDS 202 students during lectures, labs, and independent study
- **Secondary:** Reference text for health policy analysts, epidemiologists, and clinicians facing real decisions
- **Tertiary:** Standalone resource for professionals self-teaching decision science

---

## 2. DIRECTORY STRUCTURE

### Complete File Tree

```
rds202-textbook/
├── ARCHITECTURE.md                    ← You are here
├── index.html                         ← Homepage with table of contents
├── css/
│   └── theme.css                      ← Master design system (1469 lines)
├── js/
│   └── textbook.js                    ← Core framework (4 modules, 642 lines)
│
├── chapters/                          ← 12 chapter HTML files
│   ├── ch01-intro-decision-analysis.html
│   ├── ch02-structuring-decision-trees.html
│   ├── ch03-bayes-probability-revision.html
│   ├── ch04-dichotomous-continuous-tests.html
│   ├── ch05-continuous-categorical-tests.html
│   ├── ch06-screening-diagnostic-strategies.html
│   ├── ch07-valuing-individual-outcomes.html
│   ├── ch08-population-health-outcomes.html
│   ├── ch09-intro-economic-evaluation.html
│   ├── ch10-cost-effectiveness-foundations.html
│   ├── ch11-cost-effectiveness-advanced.html
│   └── ch12-discounting-policy-applications.html
│
├── appendices/                        ← 3 appendix HTML files
│   ├── appendix-a-biases-heuristics.html
│   ├── appendix-b-markov-models.html
│   └── appendix-c-covid-testing.html
│
├── assets/
│   ├── images/                        ← Diagrams, flow charts, screenshots
│   │   ├── screening-tree.svg
│   │   ├── decision-workflow.png
│   │   └── [other chapter images]
│   └── icons/                         ← UI icons
│       ├── arrow-right.svg
│       ├── checkmark.svg
│       └── [other icons]
│
└── source-materials/                  ← Raw course materials (reference only)
    ├── ch01-intro-decision-analysis/
    │   ├── Lesson.pdf
    │   ├── Slides.pdf
    │   ├── Glossary.txt
    │   └── Quiz-Questions.txt
    ├── ch02-structuring-decision-trees/
    │   ├── Lesson.pdf
    │   ├── Slides.pdf
    │   └── [...]
    ├── [... ch03 through ch12 ...]
    ├── appendix-a-biases-heuristics/
    ├── appendix-b-markov-models/
    └── appendix-c-covid-testing/
```

### Key Directories

**chapters/** — One HTML file per chapter, 3000–5000 words each, with interactive components. Start here when writing a new chapter.

**source-materials/** — Read-only reference. Each folder contains the original Canvas export materials for that chapter (PDF slides, lesson notes, quizzes). Use these to generate chapter content.

**css/theme.css** — Single source of truth for all design. Update colors, spacing, typography here and all chapters inherit.

**js/textbook.js** — Four modules: CaseStudySwitcher, DecisionGraph, SidebarNav, TextbookStructure. Do not edit unless adding new global functionality.

**index.html** — Homepage. Links to all chapters. Table of contents grid.

---

## 3. DESIGN SYSTEM

### Color Palette with Semantic Meanings

All colors defined as CSS variables in `:root` (theme.css lines 11–87). Reference with `var(--color-*)`.

#### Primary Colors
- **`--color-primary: #1B4332`** — Deep forest green. Public health brand. Headers, navigation, primary actions. Authority and trust.
- **`--color-primary-light: #2D6A4F`** — Medium green. Interactive elements, hover states, optimal paths. Slightly less formal.
- **`--color-primary-lighter: #D8F3DC`** — Pale green. Backgrounds for learning objectives, callout boxes, active states.
- **`--color-primary-dark: #081C15`** — Nearly black green. Text on white for maximum contrast. Headings.

#### Secondary Color
- **`--color-secondary: #40916C`** — Medium green. Used for links and secondary interactive elements.

#### Accent Colors
- **`--color-accent: #B7791F`** — Warm gold. Key definitions, decision node highlights, important terms. Draws attention.
- **`--color-accent-light: #FEFCBF`** — Pale gold. Background for definition boxes.

#### Semantic Colors (Decision-Specific)
- **`--color-success: #2B6CB0`** — Blue. Effectiveness lines, benefits, positive outcomes, optimal results.
- **`--color-success-light: #EBF8FF`** — Pale blue. Background for example callout boxes.

- **`--color-warning: #C05621`** — Orange. Costs, resource use, caution areas. Highlights trade-offs.
- **`--color-warning-light: #FFFAF0`** — Pale orange. Background for warning callout boxes.

- **`--color-danger: #C53030`** — Red. Adverse outcomes, sensitivity ranges, worst-case scenarios, risks.
- **`--color-danger-light: #FED7D7`** — Pale red. Background for risk callout boxes.

#### Decision Science Aliases (Used in Graphs)
```css
--color-decision-node: #2D6A4F;      /* Green square node */
--color-chance-node: #B7791F;        /* Gold circle node */
--color-outcome-node: #2B6CB0;       /* Blue diamond node */
--color-optimal-path: #2D6A4F;       /* Thicker line = follow this path */
--color-suboptimal-path: #718096;    /* Gray = not recommended */
--color-cost-line: #C05621;          /* Orange line = costs increase */
--color-effectiveness-line: #2B6CB0; /* Blue line = benefits increase */
--color-icer-threshold: #805AD5;     /* Purple dashed = WTP threshold */
--color-sensitivity-range: #E53E3E;  /* Red shaded area = uncertainty */
```

#### Neutral Colors
- **`--color-neutral-50` through `--color-neutral-900`** — Full grayscale from white (`#F9FAFB`) to near-black (`#111827`). Use for text, borders, dividers.

### Typography

All fonts imported from Google Fonts in the `<head>` of each chapter. Fallbacks specified.

- **Headings:** `Source Serif 4`, Georgia, serif
  - h1: 36px (var(--text-4xl)), weight 700, line-height 1.25
  - h2: 30px (var(--text-3xl)), weight 700, line-height 1.375, with bottom border (3px solid `--color-primary-lighter`)
  - h3: 24px (var(--text-2xl)), weight 700, line-height 1.375
  - h4: 20px (var(--text-xl)), weight 700
  - h5: 18px (var(--text-lg)), weight 600
  - h6: 16px (var(--text-base)), weight 600, uppercase, letter-spacing 0.05em

- **Body Text:** `Source Sans 3`, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
  - Standard: 16px (var(--text-base)), line-height 1.5 (var(--line-height-normal))
  - Relaxed reading: 18px, line-height 1.625 (var(--line-height-relaxed)) in main content
  - Small: 14px (var(--text-sm)) in callouts, captions
  - Tiny: 12px (var(--text-xs)) in labels

- **Math & Code:** `JetBrains Mono`, "Courier New", monospace
  - Inline code: 15px (0.9375em), with light gray background
  - Code blocks (pre): 14px (var(--text-sm)), left border in `--color-primary`

### Spacing Scale

Consistent vertical rhythm using 0.25rem increments:
- `--space-xs: 0.25rem`   (4px) — Minimal padding in small elements
- `--space-sm: 0.5rem`    (8px) — Spacing between list items
- `--space-md: 1rem`      (16px) — Standard paragraph margin, small padding
- `--space-lg: 1.5rem`    (24px) — Section spacing, callout padding
- `--space-xl: 2rem`      (32px) — Major section breaks
- `--space-2xl: 2.5rem`   (40px) — Chapter header margins
- `--space-3xl: 3rem`     (48px) — Large section gaps
- `--space-4xl: 4rem`     (64px) — Top-level margins

### Layout Dimensions

- **`--container-max-width: 1024px`** — Max width of page (sidebar + main content)
- **`--sidebar-width: 280px`** — Left sidebar for chapter navigation
- **`--content-max-width: 800px`** — Max width of main content area (constrains line length for readability)
- **`--nav-height: 60px`** — Fixed top navigation bar height
- Responsive breakpoints:
  - Desktop: 1024px+ (full sidebar + content)
  - Tablet: 768–1023px (narrower sidebar, narrower content)
  - Mobile: 640–767px (sidebar collapses, stacks content)
  - Small: <640px (single column, large margins removed)

### Shadows

Subtle depth hierarchy:
- `--shadow-xs: 0 1px 2px` — Minimal (barely visible)
- `--shadow-sm: 0 1px 3px` — Used on cards (definition, callout, case study)
- `--shadow-md: 0 4px 6px` — Hover state elevation
- `--shadow-lg: 0 10px 15px` — Interactive elements when active
- `--shadow-xl: 0 20px 25px` — Modal overlays (not used yet)

### Transitions

- `--transition-fast: 150ms ease-in-out` — Quick state changes (hover)
- `--transition-base: 250ms ease-in-out` — Standard interactions (tab switches, graph updates)
- `--transition-slow: 350ms ease-in-out` — Intentional delays for emphasis

### Border Radius

- `--radius-sm: 0.25rem` (4px) — Barely rounded (inline code, inputs)
- `--radius-md: 0.5rem` (8px) — Standard (callout boxes, cards)
- `--radius-lg: 1rem` (16px) — Containers (graph boxes, case studies)
- `--radius-xl: 1.5rem` (24px) — Buttons, prominent elements

---

## 4. CHAPTER TEMPLATE

Every chapter follows this exact HTML structure. Copy the template below and fill in the `[CONTENT GOES HERE]` sections.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chapter N: [Title] - Decision Science for Public Health</title>
    <link rel="stylesheet" href="../css/theme.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js"></script>
</head>
<body>
    <!-- Navigation Bar -->
    <nav class="site-nav">
        <a href="../index.html" class="site-nav__brand">Decision Science <span>for Public Health</span></a>
        <ul class="site-nav__links">
            <li><a href="#table-of-contents">Contents</a></li>
        </ul>
    </nav>

    <!-- Page Wrapper: Sidebar + Main Content -->
    <div class="page-wrapper">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
            <div class="sidebar__part-label">Part [N]</div>
            <a href="#ch-title" class="sidebar__link sidebar__link--active">Chapter [N]: [Title]</a>
            <a href="#section-1" class="sidebar__link">Section 1 Title</a>
            <a href="#section-2" class="sidebar__link">Section 2 Title</a>
            <!-- More section links -->
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <!-- Chapter Header -->
            <header class="chapter-header">
                <div class="chapter-header__part-label">Part [N]: [Part Title]</div>
                <div class="chapter-header__number">Chapter [N]</div>
                <h1 class="chapter-header__title" id="ch-title">[Chapter Title]</h1>
                <p class="chapter-header__subtitle">[One sentence explaining core idea]</p>
                <div class="chapter-header__authors">By Sue Goldie & Jacob Jameson</div>
            </header>

            <!-- Learning Objectives -->
            <section id="learning-objectives">
                <h2>Learning Objectives</h2>
                <div class="learning-objectives">
                    <ul class="learning-objectives__list">
                        <li class="learning-objectives__item">Objective 1</li>
                        <li class="learning-objectives__item">Objective 2</li>
                        <li class="learning-objectives__item">Objective 3</li>
                    </ul>
                </div>
            </section>

            <!-- Content Sections (h2 = new section, h3 = subsection) -->
            <section id="section-1">
                <h2>Section 1: [Title]</h2>
                <p>[3–5 paragraphs of main content]</p>

                <!-- Definition Box Example -->
                <div class="definition">
                    <h4 class="definition__term">Term Name</h4>
                    <p class="definition__text">Definition text goes here.</p>
                </div>

                <!-- Callout Example: Insight -->
                <div class="callout callout--insight">
                    <h5 class="callout__title">Key Insight</h5>
                    <p class="callout__content">Important observation or takeaway.</p>
                </div>

                <!-- Callout Example: Warning -->
                <div class="callout callout--warning">
                    <h5 class="callout__title">Common Pitfall</h5>
                    <p class="callout__content">Warn about misinterpretation or incorrect assumption.</p>
                </div>

                <!-- Callout Example: Example -->
                <div class="callout callout--example">
                    <h5 class="callout__title">Example</h5>
                    <p class="callout__content">Concrete worked example.</p>
                </div>

                <!-- Equation Block -->
                <div class="equation">
                    Expected Value = Σ (Probability × Outcome)
                    <p class="equation__label">(1.1)</p>
                </div>

                <!-- Interactive Graph Container -->
                <div class="graph-container">
                    <h3 class="graph-container__title">ROC Curve with Adjustable Threshold</h3>
                    <div class="graph-container__canvas" id="graph-roc"></div>
                    <div class="graph-container__controls">
                        <div class="graph-control">
                            <label class="graph-control__label">Sensitivity–Specificity Threshold:</label>
                            <input type="range" class="graph-control__slider" id="slider-threshold"
                                   min="0" max="100" value="50">
                            <div class="graph-control__value">Threshold: <span id="threshold-value">50</span>%</div>
                        </div>
                    </div>
                </div>

                <!-- Two-by-Two Table (for diagnostic testing chapters) -->
                <table class="two-by-two">
                    <thead>
                        <tr>
                            <th></th>
                            <th>Disease Present</th>
                            <th>Disease Absent</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th>Test Positive</th>
                            <td class="cell-tp">TP</td>
                            <td class="cell-fp">FP</td>
                        </tr>
                        <tr>
                            <th>Test Negative</th>
                            <td class="cell-fn">FN</td>
                            <td class="cell-tn">TN</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <!-- Case Study Switcher -->
            <section id="case-studies">
                <h2>Case Studies Across Health Domains</h2>
                <div class="case-study">
                    <h3 class="case-study__title">Applying [Concept] to Real Decisions</h3>
                    <ul class="case-study__tabs">
                        <li class="case-study__tab">
                            <button class="case-study__tab-button case-study__tab-button--active"
                                    data-panel="cancer-screening">Cancer Screening</button>
                        </li>
                        <li class="case-study__tab">
                            <button class="case-study__tab-button"
                                    data-panel="infectious-disease">Infectious Disease</button>
                        </li>
                        <li class="case-study__tab">
                            <button class="case-study__tab-button"
                                    data-panel="maternal-health">Maternal Health</button>
                        </li>
                        <li class="case-study__tab">
                            <button class="case-study__tab-button"
                                    data-panel="mental-health">Mental Health</button>
                        </li>
                    </ul>

                    <!-- Tab 1: Cancer Screening -->
                    <div class="case-study__panel case-study__panel--active" data-panel-id="cancer-screening">
                        <div class="case-study__context">
                            <span class="case-study__context-label">Cancer Screening:</span>
                            [Brief scenario]
                        </div>
                        <p class="case-study__text">[Case study text: 150–250 words, applying the concept to cancer screening policy]</p>
                    </div>

                    <!-- Tab 2: Infectious Disease -->
                    <div class="case-study__panel" data-panel-id="infectious-disease">
                        <div class="case-study__context">
                            <span class="case-study__context-label">Infectious Disease:</span>
                            [Brief scenario]
                        </div>
                        <p class="case-study__text">[Case study text for infectious disease]</p>
                    </div>

                    <!-- Tab 3: Maternal Health -->
                    <div class="case-study__panel" data-panel-id="maternal-health">
                        <div class="case-study__context">
                            <span class="case-study__context-label">Maternal Health:</span>
                            [Brief scenario]
                        </div>
                        <p class="case-study__text">[Case study text for maternal health]</p>
                    </div>

                    <!-- Tab 4: Mental Health -->
                    <div class="case-study__panel" data-panel-id="mental-health">
                        <div class="case-study__context">
                            <span class="case-study__context-label">Mental Health:</span>
                            [Brief scenario]
                        </div>
                        <p class="case-study__text">[Case study text for mental health]</p>
                    </div>
                </div>
            </section>

            <!-- Video Container (optional) -->
            <section id="video">
                <h2>Video Lecture</h2>
                <div class="video-container">
                    <iframe src="https://www.youtube.com/embed/[VIDEO_ID]"
                            title="Chapter [N]: [Title]" allowfullscreen></iframe>
                </div>
                <p class="video-container__caption">Sue Goldie discusses [topic]. (Runtime: XX minutes)</p>
            </section>

            <!-- Chapter Summary -->
            <section id="summary">
                <h2>Summary</h2>
                <p>[Recap the key learning objectives and main concepts in 2–3 paragraphs]</p>
            </section>

            <!-- Chapter Navigation -->
            <nav class="chapter-nav">
                <div class="chapter-nav__prev">
                    <a href="ch[N-1]-[slug].html" class="chapter-nav__link">
                        <span class="chapter-nav__label">Previous Chapter</span>
                        <span class="chapter-nav__title">Chapter [N-1]: [Title]</span>
                    </a>
                </div>
                <div class="chapter-nav__next">
                    <a href="ch[N+1]-[slug].html" class="chapter-nav__link">
                        <span class="chapter-nav__label">Next Chapter</span>
                        <span class="chapter-nav__title">Chapter [N+1]: [Title]</span>
                    </a>
                </div>
            </nav>
        </main>
    </div>

    <!-- Scripts -->
    <script src="../js/textbook.js"></script>
    <script>
        // Chapter-specific graph code here
        // Initialize DecisionGraph, populate case studies, etc.
    </script>
</body>
</html>
```

### Key Points for Chapter Authors

1. **Use semantic HTML:** `<h2>` for major sections, `<h3>` for subsections. Never skip heading levels (no h4 directly after h1).

2. **Sidebar auto-updates:** The SidebarNav module (textbook.js) automatically finds all `<h2 id="section-id">` and `<h3 id="subsection-id">` elements and builds the sidebar. So always add `id` attributes.

3. **Case Study Structure:** The case-study HTML structure shown above is required for CaseStudySwitcher to work. Four tabs, four panels. Match `data-panel` (on button) to `data-panel-id` (on panel div).

4. **Graph Containers:** Always wrap DecisionGraph visualizations in `<div class="graph-container">` with a `__title` and a `__canvas` div where the SVG will be inserted.

5. **Chapter Navigation:** Always include prev/next links at the bottom. Use TextbookStructure module (from textbook.js) to get adjacent chapter data programmatically if needed.

---

## 5. INTERACTIVE GRAPHS: DecisionGraph API

The DecisionGraph module (textbook.js, lines 76–343) is a thin D3.js wrapper for decision-specific graphs. It handles axes, scales, and common graph elements so you only write application logic.

### Creating a Graph

```javascript
const context = DecisionGraph.create('#graph-container', {
    width: 520,
    height: 380,
    xLabel: 'Test Sensitivity (%)',
    yLabel: 'Positive Predictive Value (%)',
    xDomain: [0, 100],
    yDomain: [0, 100],
    gridLines: true
});
```

### Constructor Options

```javascript
{
    width: 520,                  // SVG width in pixels
    height: 380,                 // SVG height in pixels
    margin: { top: 20, right: 20, bottom: 40, left: 60 },
    xLabel: 'X Axis',            // Bottom axis label
    yLabel: 'Y Axis',            // Left axis label
    xDomain: [0, 100],           // Min and max for x-axis scale
    yDomain: [0, 100],           // Min and max for y-axis scale
    gridLines: true,             // Show light grid?
    animate: false,              // Animate transitions? (rarely used)
    animationDuration: 800       // If animated, how long in ms
}
```

### Context Object Properties

After calling `create()`, you get a context object with these properties:

```javascript
context.svg           // D3 selection of the <svg> element
context.g             // D3 selection of the main <g> (group) element
context.xScale        // D3 linear scale for x-axis
context.yScale        // D3 linear scale for y-axis
context.config        // Your original config object
context.innerWidth    // Usable width (width - margins)
context.innerHeight   // Usable height (height - margins)
context.line          // D3 line generator (use for addLine)
context.area          // D3 area generator (use for addShaded)
```

### Methods

All methods return `this` for chaining.

#### `context.addLine(data, color, options)`
Add a line to the graph.

```javascript
const data = [
    { x: 0, y: 10 },
    { x: 50, y: 40 },
    { x: 100, y: 90 }
];

context.addLine(data, DecisionGraph.COLORS.optimalPath, {
    class: 'dynamic',
    strokeWidth: 2,
    opacity: 1
});
```

**Parameters:**
- `data`: Array of objects with `x` and `y` properties
- `color`: Hex color string (defaults to `DecisionGraph.COLORS.optimalPath`)
- `options`: `{ class, strokeWidth, opacity }`

#### `context.addShaded(data, color, options)`
Add a filled area (e.g., sensitivity range).

```javascript
const range = [
    { x: 0, y: 20, y0: 10 },    // y0 = lower bound
    { x: 50, y: 60, y0: 40 },
    { x: 100, y: 90, y0: 80 }
];

context.addShaded(range, DecisionGraph.COLORS.sensitivityRange, {
    opacity: 0.3
});
```

#### `context.addPoint(x, y, options)`
Add a single point (circle).

```javascript
context.addPoint(75, 65, {
    radius: 6,
    color: DecisionGraph.COLORS.optimalPath
});
```

#### `context.addDashedLine(points, color, options)`
Add a dashed reference line (e.g., cost-effectiveness threshold).

```javascript
context.addDashedLine(
    { x1: 0, y1: 50, x2: 100, y2: 50 },
    DecisionGraph.COLORS.icerThreshold,
    { opacity: 0.7 }
);
```

#### `context.addLabel(x, y, text, options)`
Add a text label at a point.

```javascript
context.addLabel(75, 60, 'Optimal', {
    fontSize: 12,
    anchor: 'middle',
    color: DecisionGraph.COLORS.optimalPath
});
```

#### `context.clear()`
Remove all dynamic elements (lines, shaded areas, points, labels).

```javascript
context.clear();  // Clears, then you can redraw with new data
```

### Color Conventions Reference Table

```
DecisionGraph.COLORS:
  optimalPath:        #2D6A4F  Green      Line = follow this path
  suboptimalPath:     #718096  Gray       Line = not recommended
  costLine:           #C05621  Orange     Axis or line = costs
  effectivenessLine:  #2B6CB0  Blue       Axis or line = benefits
  icerThreshold:      #805AD5  Purple     Dashed line = willingness-to-pay
  sensitivityRange:   #E53E3E  Red        Shaded area = uncertainty bounds
```

### Example: ROC Curve with Adjustable Threshold

This example (used in diagnostic testing chapters) draws a ROC curve and lets users adjust the threshold.

```javascript
// HTML has: <div id="graph-roc"></div> and
// <input type="range" id="slider-threshold" min="0" max="100" value="50">

let rocContext = null;

// Simulate ROC curve data (in reality, compute from test characteristics)
const generateROC = (threshold) => {
    const data = [];
    for (let t = 0; t <= 100; t += 5) {
        const sens = Math.max(0, 100 - Math.abs(t - threshold) * 0.5);
        const spec = Math.max(0, 100 - Math.abs(t - (100 - threshold)) * 0.5);
        data.push({ x: 100 - spec, y: sens });
    }
    return data;
};

// Initialize graph
rocContext = DecisionGraph.create('#graph-roc', {
    width: 520,
    height: 380,
    xLabel: '1 - Specificity (False Positive Rate)',
    yLabel: 'Sensitivity (True Positive Rate)',
    xDomain: [0, 100],
    yDomain: [0, 100]
});

// Draw initial ROC curve
rocContext.addLine(generateROC(50), DecisionGraph.COLORS.optimalPath);

// Slider interaction
document.getElementById('slider-threshold').addEventListener('input', (e) => {
    const threshold = parseInt(e.target.value);
    document.getElementById('threshold-value').textContent = threshold;

    rocContext.clear();
    rocContext.addLine(generateROC(threshold), DecisionGraph.COLORS.optimalPath);

    // Add diagonal reference line (chance)
    rocContext.addDashedLine(
        { x1: 0, y1: 0, x2: 100, y2: 100 },
        '#999',
        { opacity: 0.5 }
    );
});
```

### Performance Tips

1. **Use `context.clear()` before redrawing:** Prevents DOM bloat from stale SVG elements.
2. **Limit to 3 sliders max per graph:** More than that becomes confusing and slow.
3. **Debounce slider events if smooth animation isn't critical:** Prevents excessive graph redraws.
4. **Pre-compute data when possible:** If generating 100 points takes time, do it once outside the event listener.
5. **Use SVG, not Canvas:** Our graphs are exported for PDFs/printing, so SVG (vector) is better than canvas (raster).

---

## 6. CASE STUDY SWITCHER

The CaseStudySwitcher module (textbook.js, lines 10–73) handles tabbed interfaces for case studies.

### HTML Structure Required

```html
<div class="case-study">
    <h3 class="case-study__title">Title of Case Study Set</h3>

    <!-- Tab Buttons -->
    <ul class="case-study__tabs">
        <li class="case-study__tab">
            <button class="case-study__tab-button case-study__tab-button--active"
                    data-panel="cancer-screening">Cancer Screening</button>
        </li>
        <li class="case-study__tab">
            <button class="case-study__tab-button"
                    data-panel="infectious-disease">Infectious Disease</button>
        </li>
        <li class="case-study__tab">
            <button class="case-study__tab-button"
                    data-panel="maternal-health">Maternal Health</button>
        </li>
        <li class="case-study__tab">
            <button class="case-study__tab-button"
                    data-panel="mental-health">Mental Health</button>
        </li>
    </ul>

    <!-- Tab Panels -->
    <div class="case-study__panel case-study__panel--active" data-panel-id="cancer-screening">
        <div class="case-study__context">
            <span class="case-study__context-label">Cancer Screening:</span>
            Brief 1–2 sentence scenario
        </div>
        <p class="case-study__text">Main case study text (150–250 words)</p>
    </div>

    <div class="case-study__panel" data-panel-id="infectious-disease">
        <div class="case-study__context">
            <span class="case-study__context-label">Infectious Disease:</span>
            Brief scenario
        </div>
        <p class="case-study__text">Case study text</p>
    </div>

    <!-- ... repeat for maternal-health and mental-health ... -->
</div>
```

### Matching Rules (Critical)

- **Button `data-panel` attribute** must match **Panel `data-panel-id` attribute**
- Both must use the same identifier string, one of:
  - `cancer-screening`
  - `infectious-disease`
  - `maternal-health`
  - `mental-health`

If these don't match, the tab switcher won't work.

### JavaScript Auto-Initialization

```javascript
// In textbook.js, DOMContentLoaded:
CaseStudySwitcher.init();  // Automatically finds all .case-study divs and activates listeners
```

No additional code needed in your chapter — the module handles clicks automatically.

### Writing Case Studies: Domain Guidelines

Each case study should **apply the chapter concept to a real decision**. The four domains have specific characteristics:

#### Cancer Screening Domain
- **Examples:** Cervical cancer screening (Pap, HPV), breast cancer screening (mammography), colorectal cancer screening (colonoscopy, FIT)
- **Decision Points:** Who to screen? When to screen? What test to use?
- **Population:** High-income and middle-income countries; developed screening infrastructure
- **Key Metric:** Lives saved per screened population; cost per life-year gained

#### Infectious Disease Domain
- **Examples:** HIV testing and treatment, TB screening in high-risk populations, malaria rapid testing, COVID-19 testing, respiratory infection control
- **Decision Points:** Test-and-treat thresholds? Treatment for all or only symptomatic? Prevention vs. treatment trade-off?
- **Population:** Global health, tropical medicine, resource-constrained settings often relevant
- **Key Metric:** QALY gained per intervention; infection risk reduction

#### Maternal Health Domain
- **Examples:** Prenatal screening (NT scan, quad screen, NIPT), gestational diabetes screening, fetal anomaly detection, pregnancy risk assessment
- **Decision Points:** Which screening tests? Who should be offered invasive testing? Timing of delivery based on test results?
- **Population:** Pregnant women; emphasis on fetal outcome and maternal safety
- **Key Metric:** Perinatal mortality avoided; maternal morbidity prevented

#### Mental Health Domain
- **Examples:** Depression screening (PHQ-9), substance use screening, suicide risk assessment, cognitive behavioral therapy vs. medication
- **Decision Points:** Screening threshold? Universal vs. targeted screening? Who needs referral?
- **Population:** Community, clinic, correctional, workplace settings
- **Key Metric:** QALYs from depression/anxiety relief; suicide prevention; substance abuse reduced

### Case Study Template (150–250 words)

```
[Context Box - 1–2 sentences setting the scenario]

Main text (3–5 paragraphs):
1. Introduce the decision-maker and their choice
2. Explain the clinical/epidemiologic facts (disease burden, test characteristics,
   treatment efficacy)
3. State the decision the chapter concept applies to
4. Walk through the analysis step-by-step using terminology from the chapter
5. State the decision recommendation or insight

Make it concrete. Use numbers (e.g., "75% sensitivity", "$50 per test", "1,000
screened to prevent 5 deaths"). Connect directly to the chapter concept — don't
just describe the scenario, show HOW the concept solves the decision problem.
```

---

## 7. VIDEO EMBEDDING

### HTML Structure

```html
<section id="video">
    <h2>Video Lecture</h2>
    <div class="video-container">
        <iframe src="https://www.youtube.com/embed/[VIDEO_ID]"
                title="Chapter [N]: [Title]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen></iframe>
    </div>
    <p class="video-container__caption">
        Sue Goldie discusses [topic]. (Runtime: XX minutes)
    </p>
</section>
```

### CSS Handles Responsive Aspect Ratio

The `.video-container` has `padding-bottom: 56.25%` (16:9 ratio). The iframe stretches to fill. No need to calculate dimensions.

### Video Sources

- **Canvas Page:** Sue's videos are hosted on Panopto (video platform)
- **YouTube:** Alternatively, Sue's lecture videos may be published to YouTube (TBD)
- **Action:** Check the Canvas RDS 202 course page for the correct video URL for each chapter

### Caption Format

Keep captions brief: topic, runtime. Example:
> Sue Goldie discusses expected value calculation and decision trees. (Runtime: 18 minutes)

---

## 8. CHAPTER WRITING WORKFLOW

### Phase 1: Source Material Preparation

1. Open `source-materials/ch[NN]-[slug]/`
2. Read **Lesson.pdf** — comprehend the core concepts at depth
3. Skim **Slides.pdf** — note any formulas, diagrams, key definitions
4. Review **Glossary.txt** — identify crucial terms that need definition boxes
5. Scan **Quiz-Questions.txt** — understand what Sue tests for; these are hints about importance

**Time:** 2–3 hours per chapter

### Phase 2: Chapter Scaffolding

1. Create new HTML file from the template (Section 4)
2. Fill in metadata: chapter number, title, subtitle, part number, part title
3. Populate sidebar with section headings (h2 = section, h3 = subsection)
4. Add `id` attributes to all headings (auto-linked by sidebar)
5. Add learning objectives (typically 5–7, taken from source materials)

**Time:** 30 minutes

### Phase 3: Content Writing

Write 3,000–5,000 words total per chapter.

**Tone & Voice:**
- Professional, direct, dense but readable
- No emojis (ever)
- Bold sparingly — use for variable names and key terms only
- Active voice preferred
- Write for graduate-level students and practicing professionals
- Decision-centric: explain concepts through how they're used in decisions

**Section Structure (for each h2 section):**

1. **Concept Intro** (2–3 sentences) — What is this concept?
2. **Definition(s)** — Formal definition in a definition box if key
3. **Core Logic** (2–4 paragraphs) — Why does this matter? How does it work?
4. **Clinical Insight** (1 paragraph) — How does this play out in real practice?
5. **Common Pitfall** (1 paragraph in a warning callout) — What do practitioners get wrong?
6. **Math** (if applicable) — Equation in an equation block, then explain in words
7. **Transition** (1 sentence) — Lead to next section

**Example opening paragraph for a section:**
> Sensitivity and specificity quantify how well a test performs. Sensitivity is the probability the test is positive given that the disease is present; specificity is the probability the test is negative given that the disease is absent. These metrics are fixed properties of a test and do not change with disease prevalence — but **predictive values** do. Understanding this distinction is essential for correctly interpreting test results in different populations.

### Phase 4: Interactive Elements

Add 1–2 interactive graphs per chapter.

**Guidelines:**
- **Purpose first:** Does this graph answer a decision-maker's question?
- **Slider limit:** No more than 3 sliders per graph (more is overwhelming)
- **Real data:** Use realistic numbers from the source materials, not contrived examples
- **Label axes:** Make units clear (%, years, dollars, QALYs)

**Common graph types:**
- ROC curve (test trade-off: sensitivity vs. specificity)
- Cost-effectiveness frontier (cost vs. health gain across strategies)
- Sensitivity analysis (output varies with input)
- Probability tree (shows structure of a decision)
- Threshold plots (at what disease prevalence/cost does decision change?)

### Phase 5: Case Studies

Write **4 case studies**, one per domain (see Section 6 for domain guidelines).

**Word count per case study:** 150–250 words

**Structure:**
- 1–2 sentence context box setting the scenario
- 3–5 paragraphs developing the decision problem and showing how the chapter concept applies
- Concrete numbers (prevalence, test characteristics, costs, outcomes)
- Explicit recommendation or insight derived from the analysis

**Example case study outline for Chapter 3 (Bayes' Theorem):**

> **Cancer Screening:** A health department is evaluating cervical cancer screening. HPV prevalence in their population is 5%. The HPV test has 95% sensitivity and 98% specificity. What is the positive predictive value (PPV)? Using Bayes' theorem... [work through calculation] ...the PPV is only 71%. This means 29% of positive tests will be false positives. This insight drives the decision: single positive HPV should trigger retesting, not immediate referral. Bayes' theorem quantifies why prevalence matters for interpretation.

### Phase 6: Chapter Summary

Write a 2–3 paragraph summary recapping:
- The learning objectives
- How the concepts interconnect
- One future-looking sentence (how this prepares for next chapter or real-world application)

### Phase 7: Validation Checklist

Before you declare the chapter done:

- [ ] All h2 and h3 have unique `id` attributes
- [ ] Sidebar links match heading IDs
- [ ] Learning objectives are specific and testable
- [ ] At least one definition box per major concept
- [ ] At least one warning/insight callout (highlight common pitfalls)
- [ ] At least one equation if chapter includes math
- [ ] 1–2 interactive graphs with DecisionGraph API
- [ ] 4 case studies (one per domain), 150–250 words each
- [ ] Case study tabs have matching `data-panel` and `data-panel-id`
- [ ] Chapter summary recaps learning objectives
- [ ] Previous/next chapter links are correct
- [ ] Tone is professional and decision-focused
- [ ] No typos or grammar errors
- [ ] No emojis anywhere
- [ ] Chapter is 3,000–5,000 words (excluding code)

---

## 9. CURRENT STATUS

### Completed Chapters

| Chapter | Title | Status |
|---------|-------|--------|
| 1 | Introduction to Decision Analysis | **Skeleton** — structure complete, content pending |
| 2 | Structuring Problems and Decision Trees | **Skeleton** — structure complete, content pending |
| 3 | Bayes' Theorem and Probability Revision | **Skeleton** — structure complete, content pending |
| 4 | Tests with Dichotomous and Continuous Results | **Skeleton** — structure complete, content pending |
| 5 | Tests with Continuous and Categorical Results | **Skeleton** — structure complete, content pending |
| 6 | Screening and Diagnostic Strategies | **Skeleton** — structure complete, content pending |
| 7 | Valuing Individual Health Outcomes | **Skeleton** — structure complete, content pending |
| 8 | Population Health Outcomes | **Skeleton** — structure complete, content pending |
| 9 | Introduction to Economic Evaluation | **Skeleton** — structure complete, content pending |
| 10 | Cost-Effectiveness Analysis: Foundations | **Skeleton** — structure complete, content pending |
| 11 | Cost-Effectiveness Analysis: Advanced Topics | **Skeleton** — structure complete, content pending |
| 12 | Discounting and Policy Applications | **Skeleton** — structure complete, content pending |

### Completed Appendices

| Appendix | Title | Status |
|----------|-------|--------|
| A | Biases and Heuristics | **Skeleton** — structure complete, content pending |
| B | Introduction to Markov Models | **Skeleton** — structure complete, content pending |
| C | COVID-19 Testing Case Study | **Skeleton** — structure complete, content pending |

### Available Source Materials (By Chapter)

All source materials are organized in `/source-materials/` with folders matching chapter slugs. Each folder contains:
- **Lesson.pdf** — Main lecture notes or lesson content
- **Slides.pdf** — Slide deck from Canvas course
- **Glossary.txt** — Key terms and definitions
- **Quiz-Questions.txt** — Sample quiz/exam questions Sue uses

These materials are **read-only references** for writing chapters. Do not modify them.

---

## 10. PUBLISHER READINESS

### Format Advantages

This textbook is built to be **maximally portable**:

#### Static HTML
- Zero server dependencies
- Works offline completely
- No database, no authentication, no API calls
- Can be opened from USB drive, shared via email, archived forever
- Single-page loads independently

#### Export Capabilities
- **PDF Export:** Print chapters or entire textbook using browser "Save as PDF"
- **EPUB3:** HTML structure is EPUB3-compatible; can be converted with Calibre or Pandoc
- **Digital Textbook Platforms:** Publishers like Courseload, Pressbooks, or proprietary platforms can ingest this HTML structure
- **Print Publishing:** Follows semantic HTML best practices; CSS is print-friendly (see `@media print` in theme.css)

#### Graph Export
- All graphs are D3.js SVG (vector graphics)
- SVG embedded in PDF remains crisp and zoomable
- Can be extracted and used in publications, presentations, or papers

#### Accessibility
- Full heading hierarchy (h1–h6)
- Semantic HTML with proper `<section>`, `<nav>`, `<main>` tags
- ARIA labels and focus indicators for keyboard navigation
- High contrast colors (WCAG AA compliant)
- Alt text framework in place for images (currently empty; fill these in during final review)

#### Structure Designed for Conversion
- Chapter-per-file makes reorganization easy
- Consistent class naming enables automated conversion
- CSS variables enable brand color swapping for different publishers
- Flat file structure (no nested directories needed for chapters)

### Handoff to Publisher

When textbook is complete:

1. Zip the entire `rds202-textbook/` directory
2. Include README.md with versioning info:
   - Course: RDS 202, Spring 2025
   - Authors: Sue Goldie & Jacob Jameson
   - Technology: Static HTML, CSS3, D3.js 7.x
   - Compatibility: All modern browsers, IE11+ with fallbacks
3. Publisher receives:
   - Full source HTML/CSS/JS
   - Original SVG assets in `assets/images/`
   - Source materials references (not included, but listed in this ARCHITECTURE.md)

---

## 11. NEXT STEPS FOR AN LLM CO-AUTHOR

### Quick Start (Copy This)

1. **Read this document** (ARCHITECTURE.md) — you are here
2. **Pick a chapter** — start with Chapter 1 if no preference
3. **Read source materials** — open `source-materials/ch0N-[slug]/Lesson.pdf` and `Slides.pdf`
4. **Copy template** — use the HTML from Section 4 (Chapter Template)
5. **Write content** — follow Section 8 (Writing Workflow)
   - 3,000–5,000 words
   - 1–2 interactive graphs (use DecisionGraph API from Section 5)
   - 4 case studies (one per domain, 150–250 words each, use template from Section 6)
6. **Validate** — use the checklist from Section 8, Phase 7
7. **Test** — open in browser, click tabs, adjust sliders, check sidebar navigation

### During Writing

- **Stuck on a concept?** Check the Glossary.txt in source-materials for Sue's definitions
- **Need a formula?** Check Slides.pdf for exact notation
- **Unclear what to emphasize?** Check Quiz-Questions.txt — if Sue tests on it, it's important
- **Want examples?** Published literature on decision science for public health is sparse; source materials are your best guide

### Common Questions

**Q: How technical can I get with math?**
A: Math is fine, but always explain in English first. Decision-makers are not mathematicians. Every equation should answer a practical question.

**Q: What if the source materials are incomplete or vague?**
A: Use your best judgment and consult the references. Sue Goldie's published papers on cervical cancer screening, TB, and economic evaluation are standard references in the field.

**Q: Can I use figures/diagrams from the source materials?**
A: Yes, but you must create them as SVG files and save in `assets/images/` with clear naming. Do not embed PDFs or screenshots (poor resolution, licensing issues).

**Q: How many case studies per chapter?**
A: Always 4 — one for each domain (cancer screening, infectious disease, maternal health, mental health). This ensures the content is relevant to all students.

**Q: What if a concept doesn't apply to one of the four domains?**
A: Apply it as closely as possible. Every decision science concept applies to public health across all domains — that's the point of teaching it.

---

## APPENDIX: Quick Reference Component HTML

Copy-paste these snippets into your chapters. Fill in bracketed content with your text.

### Definition Box

```html
<div class="definition">
    <h4 class="definition__term">[Term Name]</h4>
    <p class="definition__text">[Definition text. Keep to 2–3 sentences.]</p>
</div>
```

**CSS Class:** `.definition` with gold left border (`--color-accent`)

---

### Callout Box: Insight

```html
<div class="callout callout--insight">
    <h5 class="callout__title">Key Insight</h5>
    <p class="callout__content">[Important observation or perspective to highlight]</p>
</div>
```

**Color:** Green background (`--color-primary-lighter`)

---

### Callout Box: Warning / Common Pitfall

```html
<div class="callout callout--warning">
    <h5 class="callout__title">Common Pitfall</h5>
    <p class="callout__content">[Common mistake practitioners make. Explain why it's wrong.]</p>
</div>
```

**Color:** Orange background (`--color-warning-light`)

---

### Callout Box: Example

```html
<div class="callout callout--example">
    <h5 class="callout__title">Example</h5>
    <p class="callout__content">[Concrete worked example with numbers and realistic scenario]</p>
</div>
```

**Color:** Blue background (`--color-success-light`)

---

### Equation Block

```html
<div class="equation">
    [Formula or equation, can include HTML entities or Unicode]
    <p class="equation__label">([Number] or [Name])</p>
</div>
```

**Example:**
```html
<div class="equation">
    Expected Value = Σ (Probability<sub>i</sub> × Outcome<sub>i</sub>)
    <p class="equation__label">(1.1 Expected Value Formula)</p>
</div>
```

---

### Graph Container

```html
<div class="graph-container">
    <h3 class="graph-container__title">[Title of Graph]</h3>
    <div class="graph-container__canvas" id="[unique-id]"></div>
    <div class="graph-container__controls">
        <div class="graph-control">
            <label class="graph-control__label">[Parameter Name]:</label>
            <input type="range" class="graph-control__slider"
                   id="[slider-id]" min="[min]" max="[max]" value="[default]">
            <div class="graph-control__value">[Display Name]:
                <span id="[value-display-id]">[default]</span>%
            </div>
        </div>
        <!-- Additional sliders as needed (limit to 3) -->
    </div>
</div>
```

**JavaScript to initialize:**
```javascript
const graphContext = DecisionGraph.create('#[unique-id]', {
    width: 520,
    height: 380,
    xLabel: '[X Axis]',
    yLabel: '[Y Axis]',
    xDomain: [0, 100],
    yDomain: [0, 100]
});

document.getElementById('[slider-id]').addEventListener('input', (e) => {
    const value = parseInt(e.target.value);
    document.getElementById('[value-display-id]').textContent = value;
    graphContext.clear();
    // Redraw graph with new value
});
```

---

### Case Study Switcher (Full)

```html
<div class="case-study">
    <h3 class="case-study__title">[Concept Name] Across Health Domains</h3>

    <ul class="case-study__tabs">
        <li class="case-study__tab">
            <button class="case-study__tab-button case-study__tab-button--active"
                    data-panel="cancer-screening">Cancer Screening</button>
        </li>
        <li class="case-study__tab">
            <button class="case-study__tab-button"
                    data-panel="infectious-disease">Infectious Disease</button>
        </li>
        <li class="case-study__tab">
            <button class="case-study__tab-button"
                    data-panel="maternal-health">Maternal Health</button>
        </li>
        <li class="case-study__tab">
            <button class="case-study__tab-button"
                    data-panel="mental-health">Mental Health</button>
        </li>
    </ul>

    <div class="case-study__panel case-study__panel--active" data-panel-id="cancer-screening">
        <div class="case-study__context">
            <span class="case-study__context-label">Cancer Screening:</span>
            [Brief 1–2 sentence scenario]
        </div>
        <p class="case-study__text">[150–250 word case study]</p>
    </div>

    <div class="case-study__panel" data-panel-id="infectious-disease">
        <div class="case-study__context">
            <span class="case-study__context-label">Infectious Disease:</span>
            [Brief scenario]
        </div>
        <p class="case-study__text">[150–250 word case study]</p>
    </div>

    <div class="case-study__panel" data-panel-id="maternal-health">
        <div class="case-study__context">
            <span class="case-study__context-label">Maternal Health:</span>
            [Brief scenario]
        </div>
        <p class="case-study__text">[150–250 word case study]</p>
    </div>

    <div class="case-study__panel" data-panel-id="mental-health">
        <div class="case-study__context">
            <span class="case-study__context-label">Mental Health:</span>
            [Brief scenario]
        </div>
        <p class="case-study__text">[150–250 word case study]</p>
    </div>
</div>
```

**Critical:** Ensure `data-panel` on button matches `data-panel-id` on div. Auto-initialized by `CaseStudySwitcher.init()`.

---

### Video Container

```html
<div class="video-container">
    <iframe src="https://www.youtube.com/embed/[VIDEO_ID]"
            title="Chapter [N]: [Title]"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen></iframe>
</div>
<p class="video-container__caption">
    Sue Goldie discusses [topic]. (Runtime: [XX] minutes)
</p>
```

Replace `[VIDEO_ID]` with YouTube video ID. Get from Canvas course page.

---

### Two-by-Two Table (Diagnostic Testing)

```html
<table class="two-by-two">
    <thead>
        <tr>
            <th></th>
            <th>Disease Present</th>
            <th>Disease Absent</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th>Test Positive</th>
            <td class="cell-tp">[TP value]</td>
            <td class="cell-fp">[FP value]</td>
        </tr>
        <tr>
            <th>Test Negative</th>
            <td class="cell-fn">[FN value]</td>
            <td class="cell-tn">[TN value]</td>
        </tr>
    </tbody>
</table>
```

**CSS applies semantic colors:**
- `.cell-tp` = Blue (true positive)
- `.cell-fp` = Orange (false positive)
- `.cell-fn` = Red (false negative)
- `.cell-tn` = Green (true negative)

---

### Chapter Navigation (Prev/Next Links)

```html
<nav class="chapter-nav">
    <div class="chapter-nav__prev">
        <a href="ch0N-[slug].html" class="chapter-nav__link">
            <span class="chapter-nav__label">Previous Chapter</span>
            <span class="chapter-nav__title">Chapter N: [Title]</span>
        </a>
    </div>
    <div class="chapter-nav__next">
        <a href="ch0M-[slug].html" class="chapter-nav__link">
            <span class="chapter-nav__label">Next Chapter</span>
            <span class="chapter-nav__title">Chapter M: [Title]</span>
        </a>
    </div>
</nav>
```

For first chapter, omit the `__prev` div. For last chapter, omit the `__next` div.

---

### Sidebar Navigation (Auto-Generated)

You don't need to write this — `SidebarNav.init()` auto-generates it from your `<h2>` and `<h3>` elements.

**Just ensure:**
- Every h2 and h3 has a unique `id` attribute
- Sidebar container exists with class `.sidebar`

Example sidebar HTML is shown in the Chapter Template (Section 4).

---

## End of ARCHITECTURE.md

This document is the master reference. Update it if you:
- Add new color variables to theme.css
- Create new JavaScript modules in textbook.js
- Establish new patterns for chapter structure
- Discover edge cases or best practices

**For questions not answered here,** consult the actual source code:
- HTML chapter structure: Open `chapters/ch01-intro-decision-analysis.html`
- CSS: Open `css/theme.css`
- JavaScript: Open `js/textbook.js`

Good luck writing! The textbook is in your hands now.
