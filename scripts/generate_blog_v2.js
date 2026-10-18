const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT_DIR, 'blog');

const newArticles = [
  {
    slug: 'dark-mode-color-design',
    category: 'Design Systems',
    title: 'Dark Mode Color Design: Building Palettes That Work in the Dark',
    metaDesc: 'Learn how to design dark mode color palettes from scratch — adapting hues, adjusting contrast, handling elevation, and testing legibility across both themes.',
    readTime: '8 min read',
    datePublished: '2026-10-18',
    toolCta: {
      title: 'Check Contrast Across Both Themes',
      desc: 'Test your foreground and background color pairs in real time — paste any dark mode combination to verify WCAG compliance instantly.',
      btnText: 'Open Color Contrast Checker',
      url: '/color-contrast-checker/'
    },
    content: `
      <h2>Why Dark Mode Is More Than Just Inverting Colors</h2>
      <p>Dark mode has evolved from a hacker-aesthetic novelty to a mainstream expectation in digital product design. Operating system support landed in macOS Mojave and iOS 13 in 2019 and Android 10 the same year. By 2023, industry surveys consistently show that over 80% of smartphone users prefer dark mode for night-time use, and roughly half keep it active all day.</p>

      <p>The most common dark mode mistake is naive color inversion — taking a light background (#FFFFFF) and simply rendering it as pure black (#000000), or flipping primary blue (#2563EB) to its photographic negative. The result looks unnatural, harsh under ambient lighting, and frequently fails accessibility requirements. Effective dark mode requires a thoughtful, purpose-built palette rather than a mathematical complement of the light version.</p>

      <h2>The Physics of Dark Mode Perception</h2>
      <p>Human eyes adapt to ambient lighting through a process called dark adaptation. In a low-light environment (watching a film, working at night), our pupils dilate and sensitivity shifts toward the rod-dominated scotopic vision system. Under these conditions:</p>

      <ul>
        <li><strong>Pure white text on black creates visual halation</strong> — a blooming, glare-like halo around letterforms that makes reading feel strenuous. This is why e-reader apps use off-white (#E8E6E3) rather than pure white (#FFFFFF) for night mode text.</li>
        <li><strong>Saturated accent colors appear more vibrant than intended</strong> — a royal blue that looks professional in daylight appears to glow and vibrate against a dark background, drawing too much attention to secondary elements.</li>
        <li><strong>Light text on dark backgrounds requires careful contrast calibration</strong> — the WCAG 4.5:1 minimum can feel too harsh in a dark environment. Experienced dark mode designers often target 7:1 to 10:1 for body text while using slightly desaturated text colors.</li>
      </ul>

      <h2>Step 1: Choose Your Dark Surface Foundation</h2>
      <p>Your dark background is not pure black. Material Design 3, Apple Human Interface Guidelines, and Microsoft Fluent Design all converge on the same insight: backgrounds should use dark desaturated colors (very low saturation blues or neutrals) rather than pure #000000.</p>

      <div class="callout">
        <p><strong>Recommended Dark Surface Scale:</strong></p>
        <ul>
          <li><strong>Base Background:</strong> <code>#0F172A</code> (Slate 900) or <code>#0B1120</code> — rich dark navy, never pure black</li>
          <li><strong>Elevated Surface (+1):</strong> <code>#1E293B</code> — cards, modals, sidebars</li>
          <li><strong>Elevated Surface (+2):</strong> <code>#334155</code> — popovers, dropdown menus</li>
          <li><strong>Elevated Surface (+3):</strong> <code>#475569</code> — tooltips, highest layers</li>
        </ul>
      </div>

      <p>This approach mirrors the material elevation system: as surfaces rise above the ground in z-space, they receive more ambient light reflection, simulated by progressively lighter background fills. The result feels physically grounded and intuitive.</p>

      <h2>Step 2: Adapt Brand Colors for Dark Backgrounds</h2>
      <p>Your light mode primary brand color (for example <code>#2563EB</code> — a medium-bright blue) likely fails on dark backgrounds in one of two ways:</p>

      <ol>
        <li><strong>Too low contrast:</strong> Medium blues can produce ratios below the 3:1 minimum required for interactive elements against dark surfaces.</li>
        <li><strong>Too visually aggressive:</strong> Full-saturation colors appear to bleed and feel aggressive against very dark backgrounds without the visual anchor of surrounding white space.</li>
      </ol>

      <p>The solution is to use a lighter shade from your color scale for dark mode interactive elements. If <code>#2563EB</code> is your light mode primary (the 600-step in your scale), switch to <code>#60A5FA</code> (the 400-step) for dark mode buttons, links, and active states. This produces dramatically better contrast against dark surfaces while maintaining hue identity.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Light Mode Color</th>
              <th>Dark Mode Equivalent</th>
              <th>Rationale</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Primary Button BG</td>
              <td><code>#2563EB</code> (Blue-600)</td>
              <td><code>#3B82F6</code> (Blue-500)</td>
              <td>Brighter on dark canvas</td>
            </tr>
            <tr>
              <td>Body Text</td>
              <td><code>#0F172A</code> (Slate-900)</td>
              <td><code>#F1F5F9</code> (Slate-100)</td>
              <td>Off-white prevents halation</td>
            </tr>
            <tr>
              <td>Muted / Secondary Text</td>
              <td><code>#64748B</code> (Slate-500)</td>
              <td><code>#94A3B8</code> (Slate-400)</td>
              <td>Preserves hierarchy</td>
            </tr>
            <tr>
              <td>Surface Card</td>
              <td><code>#F8FAFC</code> (Slate-50)</td>
              <td><code>#1E293B</code> (Slate-800)</td>
              <td>Elevation layer 1</td>
            </tr>
            <tr>
              <td>Border / Divider</td>
              <td><code>#E2E8F0</code> (Slate-200)</td>
              <td><code>#334155</code> (Slate-700)</td>
              <td>Subtle but visible</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Step 3: Implement with CSS Custom Properties</h2>
      <p>The most maintainable approach to dual-theme design uses CSS custom properties with <code>prefers-color-scheme</code>. Define semantic tokens (not literal color names) in <code>:root</code>, then override them in the dark media query:</p>

      <pre><code>:root {
  --bg: #f8f9ff;
  --surface: #ffffff;
  --text: #0f172a;
  --text-muted: #64748b;
  --brand: #2563eb;
  --border: #e2e8f0;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f172a;
    --surface: #1e293b;
    --text: #f1f5f9;
    --text-muted: #94a3b8;
    --brand: #3b82f6; /* lighter shade for dark bg */
    --border: #334155;
  }
}</code></pre>

      <p>Every component built using these tokens will automatically respond to the user system preference. No JavaScript required, no flash of unstyled content, and zero extra bundle weight.</p>

      <h2>Step 4: Test Contrast in Both Contexts</h2>
      <p>A critical mistake in dark mode implementation is testing only in the active mode during development. Always audit every key text-background pair in both light and dark contexts before shipping.</p>

      <p>Common dark mode contrast failures include placeholder text that already failed in light mode becoming even more invisible on dark inputs, focus indicators designed for white backgrounds that become invisible on dark surfaces, and success or error semantic colors that shift apparent brightness dramatically when backgrounds invert.</p>

      <p>Use our <a href="/color-contrast-checker/">Color Contrast Checker</a> to audit each combination explicitly, and our <a href="/color-shades-generator/">Color Shades Generator</a> to generate the full tonal scale needed to find the right lightness adjustment for each mode.</p>
    `
  },
  {
    slug: 'designing-for-color-blindness',
    category: 'Accessibility',
    title: 'Designing for Color Blindness: A Practical Accessibility Guide',
    metaDesc: 'Learn how to make UI designs accessible to the 300 million people with color vision deficiency. Covers types of color blindness, simulation tools, design rules, and common pitfalls.',
    readTime: '7 min read',
    datePublished: '2026-10-18',
    toolCta: {
      title: 'Verify Your Color Combinations',
      desc: 'Test foreground and background pairs against WCAG contrast thresholds — the first line of defense for color-blind accessible design.',
      btnText: 'Open Color Contrast Checker',
      url: '/color-contrast-checker/'
    },
    content: `
      <h2>The Scope of Color Vision Deficiency</h2>
      <p>Color blindness — more precisely called color vision deficiency (CVD) — affects approximately 300 million people worldwide. In populations of Northern European descent, it occurs in around 8% of males and 0.5% of females, making it one of the most common inherited traits in humans. In a typical enterprise software user base of 10,000 people, you can statistically expect 400 to 800 users with some form of CVD.</p>

      <p>Unlike many accessibility considerations that require specialized hardware or software, color blindness impairs the ability to distinguish everyday digital interfaces without any apparent indication. Users with CVD rarely report their condition; they quietly struggle with interfaces that rely on color as the sole means of communication.</p>

      <h2>The Main Types of Color Blindness</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Prevalence (Males)</th>
              <th>What They Cannot Distinguish</th>
              <th>Affected Color Pairs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Deuteranopia / Deuteranomaly</strong></td>
              <td>~5% (most common)</td>
              <td>Red-green distinction (green cone missing/deficient)</td>
              <td>Red/green, purple/blue, orange/brown</td>
            </tr>
            <tr>
              <td><strong>Protanopia / Protanomaly</strong></td>
              <td>~2.5%</td>
              <td>Red perception (red cone missing/deficient)</td>
              <td>Red appears very dark, confusion with green/brown</td>
            </tr>
            <tr>
              <td><strong>Tritanopia / Tritanomaly</strong></td>
              <td>~0.001% (rare)</td>
              <td>Blue-yellow distinction (blue cone missing)</td>
              <td>Blue/green, yellow/pink, purple/red</td>
            </tr>
            <tr>
              <td><strong>Achromatopsia</strong></td>
              <td>~0.003%</td>
              <td>All color — sees only grayscale</td>
              <td>Any color distinction</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>The Fundamental Rule: Never Use Color Alone</h2>
      <p>WCAG 2.2 Success Criterion 1.4.1 (Use of Color) states explicitly: Color is not used as the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element.</p>

      <p>This single principle, applied consistently, eliminates the majority of color blindness accessibility issues. Every piece of information conveyed through color must have a redundant visual cue:</p>

      <ul>
        <li><strong>Form validation errors:</strong> Do not only change the input border from gray to red. Add an error icon, a descriptive error message below the field, and optionally a text label color change.</li>
        <li><strong>Chart data series:</strong> Do not differentiate data series solely by color fill. Add distinct patterns, icons, or direct labels to each series.</li>
        <li><strong>Status indicators:</strong> Traffic-light systems (red/amber/green) must include text labels such as Critical, Warning, and Healthy, or icons for users who cannot distinguish the hues.</li>
        <li><strong>Links vs plain text:</strong> Ensure links are distinguishable from surrounding text by underline or font weight, not color alone.</li>
      </ul>

      <h2>Designing a Color-Blind Friendly Palette</h2>
      <p>Certain color combinations are statistically safe for the majority of CVD users, while others should be avoided entirely as primary differentiation mechanisms:</p>

      <h3>Safe Color Pairs (distinguishable by most CVD types):</h3>
      <ul>
        <li>Blue and Orange</li>
        <li>Blue and Red (with sufficient lightness difference)</li>
        <li>Dark Purple and Yellow</li>
        <li>Black and White (always safe)</li>
        <li>Blue and Grey (with lightness variation)</li>
      </ul>

      <h3>Problematic Color Pairs to Avoid as Sole Differentiators:</h3>
      <ul>
        <li>Red and Green (affects ~8% of male users — the most common CVD)</li>
        <li>Red and Brown</li>
        <li>Green and Brown</li>
        <li>Blue and Purple (especially at similar lightness)</li>
        <li>Pink and Grey</li>
      </ul>

      <div class="callout">
        <p><strong>The Grayscale Test:</strong> Convert your UI to grayscale in CSS using <code>filter: grayscale(100%)</code> on the root element, or use your OS grayscale mode. If all critical information, interactive states, and data distinctions remain fully understandable, your design passes the fundamental color accessibility test.</p>
      </div>

      <h2>Simulating Color Blindness During Design</h2>
      <p>Several tools allow you to simulate how your design appears under different CVD conditions:</p>

      <ul>
        <li><strong>Chrome DevTools:</strong> Open DevTools, go to the Rendering tab, and select Emulate vision deficiencies. Choose from Protanopia, Deuteranopia, Tritanopia, Achromatopsia, and blurred vision.</li>
        <li><strong>macOS:</strong> System Preferences, Accessibility, Display, Color Filters. Select from Grayscale, Red/Green filter Protanopia, Red/Green filter Deuteranopia, or Blue/Yellow filter Tritanopia.</li>
        <li><strong>Windows:</strong> Settings, Ease of Access, Color Filters. Provides Grayscale, Inverted, and Grayscale-Inverted options plus color blindness filters.</li>
        <li><strong>Figma:</strong> The Color Blind plugin by Adam Argyle simulates all major CVD types directly in your design canvas.</li>
      </ul>

      <h2>Practical Design Checklist for CVD Accessibility</h2>
      <ol>
        <li>All error, success, and warning states use icons AND text in addition to color change</li>
        <li>Form input focus states are distinguishable without relying on color (outline plus background change)</li>
        <li>Links within body text have an underline or other non-color differentiator</li>
        <li>Charts and data visualizations use patterns, labels, or shapes as secondary encodings</li>
        <li>UI passes grayscale simulation without loss of meaning</li>
        <li>Interactive elements meet <a href="/color-contrast-checker/">WCAG 3:1 non-text contrast</a> requirements for users with low vision combined with CVD</li>
        <li>Color palette reviewed under deuteranopia and protanopia simulation (the most common CVDs)</li>
      </ol>
    `
  },
  {
    slug: 'brand-color-palette-guide',
    category: 'Branding',
    title: 'How to Choose a Brand Color Palette: A Step-by-Step Guide',
    metaDesc: 'A practical guide to choosing your brand color palette from scratch. Learn the psychology behind strategic color choices, how to build a full system from a single hue, and how to test for accessibility.',
    readTime: '8 min read',
    datePublished: '2026-10-18',
    toolCta: {
      title: 'Generate Your Brand Palette',
      desc: 'Explore complementary, analogous, and triadic harmonies from your brand anchor color. Lock favorites and regenerate the rest.',
      btnText: 'Try Color Palette Generator',
      url: '/color-palette-generator/'
    },
    content: `
      <h2>Why Your Brand Color Is a Business Decision</h2>
      <p>In 2006, researchers Labrecque and Milne published a landmark study in the Journal of the Academy of Marketing Science demonstrating that color accounts for up to 90% of an initial product impression when consumers view an unknown brand for the first time. A subsequent 2013 study titled The Impact of Color in Marketing found that 85% of shoppers name color as a primary reason for buying a particular product.</p>

      <p>Color is not a cosmetic decision made at the end of a branding process. It is a strategic communication tool that triggers instant emotional and cognitive associations before a single word of your brand copy has been read.</p>

      <h2>Step 1: Define What Your Brand Must Communicate</h2>
      <p>Before selecting any hue, articulate three to five emotional territories that your brand must occupy in the audience's mind. These territories should derive directly from your value proposition and target customer research:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Emotional Territory</th>
              <th>Color Families That Deliver It</th>
              <th>Industry Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Trust, Stability, Intelligence</td>
              <td>Navy Blue, Royal Blue, Deep Teal</td>
              <td>IBM, Facebook, Ford, Chase</td>
            </tr>
            <tr>
              <td>Energy, Passion, Urgency</td>
              <td>Red, Crimson, Coral Orange</td>
              <td>YouTube, Netflix, Coca-Cola</td>
            </tr>
            <tr>
              <td>Growth, Health, Sustainability</td>
              <td>Emerald Green, Sage, Forest</td>
              <td>Whole Foods, Spotify (early), John Deere</td>
            </tr>
            <tr>
              <td>Creativity, Luxury, Mystery</td>
              <td>Deep Violet, Indigo, Plum</td>
              <td>Hallmark, Cadbury, Twitch</td>
            </tr>
            <tr>
              <td>Optimism, Warmth, Innovation</td>
              <td>Amber, Gold, Sunflower Yellow</td>
              <td>IKEA, McDonald's, Snapchat</td>
            </tr>
            <tr>
              <td>Professional, Clean, Modern</td>
              <td>Pure White, Light Grey, Minimal Neutrals</td>
              <td>Apple, Tesla, Muji</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Step 2: Choose Your Anchor Hue</h2>
      <p>Your brand anchor hue is the single color that is unmistakably yours across all touchpoints. Selecting it requires three considerations:</p>

      <h3>1. Category Convention and Differentiation</h3>
      <p>Research the dominant color in your competitive category. Blue dominates fintech and enterprise SaaS. Green leads in wellness and sustainability. If your entire category is blue, differentiation logic might suggest exploring teal, indigo, or violet — distinctive enough to stand out while remaining within the trustworthy emotional territory.</p>

      <h3>2. Versatility Across Applications</h3>
      <p>Your anchor hue must function at full saturation on a white background (printed collateral, website headers) and as a subtle tint (email backgrounds, app surface fills). Test candidate hues by generating a full tonal scale using our <a href="/color-shades-generator/">Color Shades Generator</a> to ensure the scale includes usable light variants (50 to 200 range) and authoritative dark variants (700 to 900 range).</p>

      <h3>3. Digital Accessibility Compliance</h3>
      <p>Your anchor hue at 500-weight must produce at minimum a 4.5:1 contrast ratio against white when used with white text, OR against your darkest text color when used as a text-on-white hyperlink. Run every candidate color through our <a href="/color-contrast-checker/">Color Contrast Checker</a> before committing. A hue that fails WCAG AA creates technical debt and legal exposure from day one.</p>

      <h2>Step 3: Build Your Supporting Cast</h2>
      <p>No brand operates on a single color. The complete brand color system typically includes:</p>

      <ul>
        <li><strong>Primary Brand Color:</strong> Anchor hue, most visible application (buttons, CTAs, key illustrations)</li>
        <li><strong>Secondary Color:</strong> A complementary or analogous companion used for accents, data visualization, and secondary UI elements</li>
        <li><strong>Neutral Palette:</strong> A gray family (ideally slightly tinted toward your primary) for backgrounds, text, and borders</li>
        <li><strong>Semantic Colors:</strong> Success green, warning amber, danger red — typically shared conventions rather than brand-specific choices</li>
        <li><strong>Photography Color Direction:</strong> Describes which temperature and saturation photographs should have when selected for brand communications</li>
      </ul>

      <h2>Step 4: Test Across Real Contexts</h2>
      <p>A brand color that looks beautiful in an isolated Figma frame can fail spectacularly in real-world applications. Before finalizing, test your palette across:</p>

      <ul>
        <li><strong>Multiple screen types:</strong> OLED phones render colors with extreme saturation; budget LCD monitors render them dull. Test on both.</li>
        <li><strong>Projected environments:</strong> Conference presentations and demo environments use projectors that shift and desaturate colors unpredictably.</li>
        <li><strong>Print applications:</strong> RGB color gamuts do not map cleanly to CMYK print. Request Pantone references from your brand agency for any physical applications.</li>
        <li><strong>Dark mode:</strong> More than half your digital audience may view your brand in dark mode. Verify your color holds its character on dark surfaces without requiring a complete redesign.</li>
      </ul>

      <p>Use our <a href="/color-palettes/">Browse Palettes gallery</a> for inspiration before committing, and the <a href="/color-palette-generator/">Palette Generator</a> to explore harmony relationships interactively.</p>
    `
  },
  {
    slug: 'css-custom-properties-color-theming',
    category: 'CSS & Code',
    title: 'CSS Custom Properties for Color Theming: A Design System Approach',
    metaDesc: 'Master CSS custom properties for scalable color theming. Learn naming conventions, token hierarchies, dark mode implementation, and component-level overrides with practical examples.',
    readTime: '7 min read',
    datePublished: '2026-10-18',
    toolCta: {
      title: 'Generate Your Color Scale',
      desc: 'Create a complete tonal scale from any base color and export it as CSS custom property declarations ready to paste.',
      btnText: 'Open Color Shades Generator',
      url: '/color-shades-generator/'
    },
    content: `
      <h2>The Problem CSS Custom Properties Solve</h2>
      <p>Before CSS custom properties (commonly called CSS variables), maintaining color consistency across a large web application meant duplicating hex codes throughout thousands of lines of CSS, depending on Sass or Less preprocessing, or using a CSS-in-JS solution that added JavaScript overhead to what should be a pure styling concern.</p>

      <p>Introduced in the CSS Custom Properties Level 1 specification and supported in all modern browsers since 2016, CSS custom properties enable true runtime design tokens — values that cascade, can be overridden in local scope, respond to media queries, and are fully accessible via JavaScript without style recalculation.</p>

      <h2>Understanding the Token Hierarchy</h2>
      <p>A well-structured color token system operates across three semantic layers:</p>

      <h3>Layer 1: Raw Scale Tokens</h3>
      <p>These are the mathematical outputs of your color scale generator — every step of every hue in your palette. They are named descriptively and serve as the vocabulary from which higher-level tokens are drawn:</p>

      <pre><code>:root {
  /* Blue Scale */
  --color-blue-50:  #eff6ff;
  --color-blue-100: #dbeafe;
  --color-blue-200: #bfdbfe;
  --color-blue-300: #93c5fd;
  --color-blue-400: #60a5fa;
  --color-blue-500: #3b82f6;
  --color-blue-600: #2563eb;
  --color-blue-700: #1d4ed8;
  --color-blue-800: #1e40af;
  --color-blue-900: #1e3a8a;
  --color-blue-950: #172554;
}</code></pre>

      <h3>Layer 2: Semantic Decision Tokens</h3>
      <p>These tokens assign meaning to the raw scale values. They describe intent rather than appearance — <code>--color-action</code> rather than <code>--color-blue-600</code>. This is where your design decisions live:</p>

      <pre><code>:root {
  /* Semantic assignments — light mode */
  --bg:           var(--color-slate-50);
  --surface:      #ffffff;
  --text:         var(--color-slate-900);
  --text-muted:   var(--color-slate-400);
  --border:       var(--color-slate-200);

  --action:       var(--color-blue-600);
  --action-hover: var(--color-blue-700);
  --action-text:  #ffffff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg:           var(--color-slate-900);
    --surface:      #1e293b;
    --text:         var(--color-slate-100);
    --text-muted:   var(--color-slate-400);
    --border:       #334155;
    --action:       var(--color-blue-400);
    --action-hover: var(--color-blue-300);
    --action-text:  var(--color-slate-900);
  }
}</code></pre>

      <h3>Layer 3: Component-Level Tokens</h3>
      <p>The most granular layer allows specific components to override semantic tokens within their scope using CSS custom property inheritance:</p>

      <pre><code>.card {
  --surface: var(--color-slate-50);
  background: var(--surface);
  border: 1px solid var(--border);
}

.btn--success {
  --action: var(--success);
  --action-hover: #047647;
}
.btn--success:is(:hover, :focus-visible) {
  background: var(--action-hover);
}</code></pre>

      <h2>Naming Convention Best Practices</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Anti-Pattern</th>
              <th>Why It Breaks Down</th>
              <th>Better Alternative</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>--blue</code></td>
              <td>Not descriptive — blue might become teal in a rebrand</td>
              <td><code>--color-action</code> or <code>--brand-primary</code></td>
            </tr>
            <tr>
              <td><code>--button-color</code></td>
              <td>Too component-specific for a global token</td>
              <td><code>--action</code> (shared by buttons, links, checkboxes)</td>
            </tr>
            <tr>
              <td><code>--lightblue</code></td>
              <td>No scale context — is this the 100 or the 300?</td>
              <td><code>--color-blue-200</code></td>
            </tr>
            <tr>
              <td><code>--text1</code>, <code>--text2</code></td>
              <td>Opaque numbering with no semantic meaning</td>
              <td><code>--text</code>, <code>--text-muted</code>, <code>--text-disabled</code></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Accessing CSS Variables in JavaScript</h2>
      <p>Unlike Sass variables which are compiled away, CSS custom properties are live in the browser CSSOM. JavaScript can read and write them at runtime without triggering full style recalculation:</p>

      <pre><code>// Read a CSS custom property value
const root = document.documentElement;
const actionColor = getComputedStyle(root)
  .getPropertyValue('--action')
  .trim();

// Override a token at runtime (e.g. user theme picker)
root.style.setProperty('--action', '#7c3aed');

// Remove the override, restoring the stylesheet default
root.style.removeProperty('--action');</code></pre>

      <p>This pattern powers runtime theme customization, per-user color preference saving, and dynamic design token preview tools — all without a single full-page reload. Pair this technique with our <a href="/color-shades-generator/">Shades Generator</a> to generate complete token scales, and our <a href="/hex-to-rgb/">HEX to RGB Converter</a> to translate brand hex codes into HSL values ideal for custom property use.</p>
    `
  },
  {
    slug: 'monochromatic-color-schemes-ui',
    category: 'Color Theory',
    title: 'Monochromatic Color Schemes in UI Design: When Less Is More',
    metaDesc: 'Discover how monochromatic color palettes create elegant, cohesive interfaces. Learn to vary lightness, saturation, and opacity to build depth with a single hue.',
    readTime: '6 min read',
    datePublished: '2026-10-18',
    toolCta: {
      title: 'Build Your Monochromatic Scale',
      desc: 'Generate a complete 10-step tonal ramp from your chosen hue, and export it as CSS custom properties or JSON tokens.',
      btnText: 'Open Color Shades Generator',
      url: '/color-shades-generator/'
    },
    content: `
      <h2>The Power of Single-Hue Restraint</h2>
      <p>In a world of increasingly noisy, color-saturated interfaces, monochromatic design has emerged as a hallmark of sophisticated product craft. Companies known for quiet precision — Apple, Notion, Linear, Figma in dark mode — rely heavily on monochromatic systems to create interfaces that feel focused, professional, and completely free of visual static.</p>

      <p>A monochromatic color scheme uses variations of a single hue by manipulating its lightness and saturation properties. Rather than reaching for contrast through complementary or triadic hue combinations, the designer achieves hierarchy, depth, and emphasis through tonal relationships within a single family.</p>

      <h2>Why Monochromatic Works So Well in UI</h2>
      <ul>
        <li><strong>Zero hue conflict:</strong> Every element speaks the same tonal language. There is no risk of clashing hue combinations, no problematic complementary-color vibration in adjacent elements, and no cognitive overload from processing multiple color identities simultaneously.</li>
        <li><strong>Content remains the hero:</strong> When the surrounding UI chrome operates in neutral-to-subdued tones, photography, data visualizations, user-generated content, and key CTAs can use stronger color to stand out without competition.</li>
        <li><strong>Extreme scalability:</strong> A monochromatic system scales from a simple landing page to a complex application without requiring new color decisions as the product grows.</li>
        <li><strong>Superior dark mode behavior:</strong> Dark mode implementations are dramatically simpler in monochromatic systems because there is no hue-shift complexity — only lightness inversion within the same family.</li>
      </ul>

      <h2>The Three Dimensions of Monochromatic Variation</h2>

      <h3>1. Lightness Variation (Tonal Scale)</h3>
      <p>The primary tool in a monochromatic approach is the tonal scale — a systematic series of lightness values from near-white to near-black. This scale provides all the surface, text, and border values you need:</p>

      <pre><code>/* A slate-based monochromatic system */
:root {
  --surface-base:    hsl(215 20% 98%); /* Near-white background */
  --surface-raised:  hsl(215 20% 94%); /* Card surfaces */
  --surface-sunken:  hsl(215 20% 90%); /* Input fields */
  --border:          hsl(215 20% 82%); /* Dividers, outlines */
  --text-muted:      hsl(215 20% 45%); /* Secondary text */
  --text:            hsl(215 20% 16%); /* Primary text */
  --text-emphasis:   hsl(215 20%  8%); /* Headings */
}</code></pre>

      <h3>2. Saturation Variation (Chromatic Pop)</h3>
      <p>Within a single hue, saturation creates focus. Low saturation (0 to 20%) produces neutral grays that form the visual foundation. Mid saturation (40 to 60%) creates gentle brand warmth. High saturation (80 to 100%) at the anchor hue's base lightness creates the brand pop for CTAs and active states:</p>

      <pre><code>/* Same hue (220 degrees), different saturation */
--neutral-bg:   hsl(220  8% 97%); /* Almost pure white-gray */
--neutral-card: hsl(220 12% 92%); /* Very subtle blue-tinted */
--neutral-text: hsl(220 15% 20%); /* Rich blue-leaning dark */
--brand-cta:    hsl(220 82% 52%); /* Fully saturated brand blue */</code></pre>

      <h3>3. Opacity Variation (Layering)</h3>
      <p>RGBA opacity is a powerful monochromatic tool for creating layered visual states. Using <code>hsl(H S% L% / alpha)</code>, you can create hover states, focus glows, and overlay scrim effects that stay perfectly within the monochromatic family:</p>

      <pre><code>/* Hover state using opacity on brand color */
.card:hover {
  background: hsl(220 82% 52% / 0.06);
}

/* Focus ring */
:focus-visible {
  outline: 2px solid hsl(220 82% 52% / 0.8);
  box-shadow: 0 0 0 4px hsl(220 82% 52% / 0.15);
}</code></pre>

      <h2>Monochromatic + One Accent: The 95/5 Rule</h2>
      <p>Pure monochromatic design can occasionally feel too restrained — lacking the visual signaling needed to guide user attention toward a critical primary action. The solution is the 95/5 rule: keep 95% of the interface within the monochromatic family, and reserve a single distinct accent color for the most important 5% of interactive elements (typically the single primary CTA button per page).</p>

      <div class="callout">
        <p><strong>Example:</strong> A slate-grey monochromatic dashboard with a single <code>hsl(262 80% 58%)</code> violet accent on the primary action button. The violet appears nowhere else in the interface, giving the eye exactly one place to go when it needs to act.</p>
      </div>

      <h2>Accessibility in Monochromatic Systems</h2>
      <p>The most common pitfall in monochromatic design is assuming that because all elements share the same hue family, contrast is inherently adequate. Lightness differences must still meet WCAG numerical thresholds regardless of how harmonious the palette feels visually.</p>

      <p>Always verify text-background combinations using our <a href="/color-contrast-checker/">Contrast Checker</a>, paying particular attention to muted secondary text colors and interactive element boundaries. Our <a href="/color-shades-generator/">Shades Generator</a> can produce your complete monochromatic tonal scale and help identify which step combinations are safe for text, which for borders, and which for surface fills only.</p>
    `
  },
  {
    slug: 'color-psychology-marketing-branding',
    category: 'Branding',
    title: 'Color Psychology in Marketing and Branding: What the Research Says',
    metaDesc: 'An evidence-based guide to how color influences consumer perception, purchase intent, and brand identity. Explore the psychology behind major brand color decisions and how to apply them.',
    readTime: '8 min read',
    datePublished: '2026-10-18',
    toolCta: {
      title: 'Find Your Brand Color Harmony',
      desc: 'Generate color palette combinations that convey your brand emotional territory using proven color harmony formulas.',
      btnText: 'Try Color Palette Generator',
      url: '/color-palette-generator/'
    },
    content: `
      <h2>Color as a Psychological Channel</h2>
      <p>Color bypasses cognitive processing faster than language. The brain visual cortex processes color input in approximately 12 to 25 milliseconds — far faster than the 200 to 500 milliseconds required for reading and semantic comprehension of a word. This neurological speed advantage makes color the fastest and most emotionally immediate communication channel available to brand designers.</p>

      <p>A 2010 meta-analysis by Labrecque and Milne synthesized decades of color research and found that 77% of brand recognition is attributed to color alone in multi-attribute product recognition studies. When people think of Amazon, the first mental image is orange. For Twitter, blue. For WhatsApp, green. The logo shape frequently comes second.</p>

      <h2>The Meaning of Colors Across Cultures</h2>
      <p>While some color associations are deeply biological (red elevating heart rate, blue promoting calm are consistently measured across cultures), many associations are cultural constructs. Designing for a global audience requires sensitivity to geographic variation:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Color</th>
              <th>Western Markets</th>
              <th>East Asian Markets</th>
              <th>Middle East</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Red</strong></td>
              <td>Danger, passion, urgency</td>
              <td>Good fortune, prosperity (China)</td>
              <td>Danger, caution</td>
            </tr>
            <tr>
              <td><strong>White</strong></td>
              <td>Purity, cleanliness, minimal</td>
              <td>Mourning, death (in some contexts)</td>
              <td>Purity, peace</td>
            </tr>
            <tr>
              <td><strong>Green</strong></td>
              <td>Nature, growth, success, safe</td>
              <td>Youth, fresh energy</td>
              <td>Holy, paradise (Islamic tradition)</td>
            </tr>
            <tr>
              <td><strong>Purple</strong></td>
              <td>Luxury, royalty, creativity</td>
              <td>Love, wealth, privilege</td>
              <td>Royalty, mystery</td>
            </tr>
            <tr>
              <td><strong>Yellow</strong></td>
              <td>Optimism, caution (warning signs)</td>
              <td>Sacred, imperial (historical China)</td>
              <td>Happiness, wisdom</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>The Five Most Evidence-Backed Color Effects</h2>

      <h3>1. Red Increases Perceived Urgency and Impulse</h3>
      <p>Neuroimaging studies show that red exposure activates the amygdala — the brain threat and reward processing center — producing measurable increases in alertness, arousal, and decision speed. E-commerce platforms have measured conversion lift of 21 to 35% when primary CTA buttons switch from green or blue to red. However, context matters: red works less well in financial services where it connotes loss.</p>

      <h3>2. Blue Builds Trust and Delays Decision-Making</h3>
      <p>Blue universal association with water, sky, and calm promotes feelings of reliability and safety. This explains its overwhelming dominance in financial services (Visa, Mastercard, PayPal, Chase, American Express), technology (IBM, Dell, Intel, HP, Samsung), and healthcare (Oral-B, Philips, Pfizer). However, blue also suppresses urgency — retailers avoid blue for limited time offer banners where speed of decision is essential.</p>

      <h3>3. Green Signals Permission, Nature, and Financial Gain</h3>
      <p>Green shares neurological associations with natural nourishment and safety in evolutionary psychology. Whole Foods, John Deere, Animal Planet, and BP all deploy green to anchor perceptions of natural authenticity. In e-commerce, green confirm buttons often outperform other colors for checkout completion steps.</p>

      <h3>4. Yellow Grabs Attention Faster Than Any Other Hue</h3>
      <p>The human visual system has peak luminance sensitivity around the 570-nanometer wavelength — precisely the yellow portion of the visible spectrum. This biological quirk makes yellow the highest-attention-grabbing hue at matched saturation levels. Post-it notes, taxi cabs, school buses, and hazard caution signs exploit this effect. In UI design, yellow makes excellent notification badges and new feature tooltips, but strains readability at text sizes — never use yellow for body copy.</p>

      <h3>5. Purple Signals Rarity and Luxury</h3>
      <p>Historically, Tyrian purple dye was extracted from sea snails at a production ratio of 1 gram per 10,000 snails, making it the most expensive colorant in the ancient world. Reserved for Roman emperors and Catholic bishops, its scarcity became encoded as luxury. Modern luxury brands (Cadbury, Hallmark, Crown Royal) deliberately exploit this inherited cultural association.</p>

      <h2>Applying Color Psychology in Practice</h2>
      <p>Rather than treating color psychology as a simplistic lookup table, apply it through a context-first framework:</p>

      <ol>
        <li><strong>Category conventions:</strong> What does your direct competitive set use? Are you affirming category norms (to build category fluency) or differentiating (to stand out)?</li>
        <li><strong>Target audience demographics:</strong> Age, cultural background, and income level all correlate with documented color preferences.</li>
        <li><strong>Touchpoint context:</strong> The brand color on a luxury packaging box operates in a different ambient environment than the same color in a mobile push notification icon.</li>
        <li><strong>Accessibility floor:</strong> All the psychological sophistication in the world is irrelevant if your color system fails WCAG contrast requirements. Use our <a href="/color-contrast-checker/">Contrast Checker</a> as a mandatory final gate.</li>
        <li><strong>Test, do not theorize:</strong> A/B test color variants in your actual UI with your actual users. General color psychology provides hypotheses, not conclusions.</li>
      </ol>

      <p>Ready to explore harmonious color combinations for your brand? Our <a href="/color-palette-generator/">Color Palette Generator</a> lets you explore complementary, analogous, and triadic harmonies instantly. Browse existing curated <a href="/color-palettes/">color palettes</a> for real-world inspiration before making your final brand color decisions.</p>
    `
  }
];

function buildArticleHtml(article) {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${article.title} | Chroma Palette Blog</title>
  <meta name="description" content="${article.metaDesc}">
  <link rel="canonical" href="https://www.chromapalette.com/blog/${article.slug}/">
  <meta property="og:title" content="${article.title}">
  <meta property="og:description" content="${article.metaDesc}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://www.chromapalette.com/blog/${article.slug}/">
  <meta property="og:site_name" content="Chroma Palette">
  <meta property="og:image" content="https://www.chromapalette.com/assets/img/og-default.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="https://www.chromapalette.com/assets/img/og-default.png">
  <link rel="apple-touch-icon" href="../../assets/img/apple-touch-icon.png">
  <meta name="theme-color" content="#2a9d8f" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#1d2a3a" media="(prefers-color-scheme: dark)">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet">
  <link rel="stylesheet" href="../../assets/css/styles.css">
  <link rel="icon" href="../../assets/img/favicon.svg" type="image/svg+xml">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "${article.title.replace(/"/g, '&quot;')}",
    "description": "${article.metaDesc.replace(/"/g, '&quot;')}",
    "author": { "@type": "Organization", "name": "Chroma Palette", "url": "https://www.chromapalette.com/" },
    "publisher": { "@type": "Organization", "name": "Chroma Palette", "url": "https://www.chromapalette.com/" },
    "datePublished": "${article.datePublished}",
    "dateModified": "${article.datePublished}",
    "mainEntityOfPage": "https://www.chromapalette.com/blog/${article.slug}/"
  }
  </script>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.chromapalette.com/" },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.chromapalette.com/blog/" },
      { "@type": "ListItem", "position": 3, "name": "${article.title.replace(/"/g, '&quot;')}", "item": "https://www.chromapalette.com/blog/${article.slug}/" }
    ]
  }
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="site-header__inner">
      <a class="brand" href="/">
        <span class="brand__mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c.6 0 1-.4 1-1 0-.3-.1-.5-.3-.7-.2-.2-.3-.5-.3-.8 0-.6.4-1 1-1h2a5 5 0 0 0 5-5c0-5.2-4-9.5-8.4-9.5z"/><circle cx="7.5" cy="10.5" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="16.5" cy="10" r="1.3"/></svg>
        </span>
        Chroma Palette
      </a>
      <button class="btn btn--ghost nav-toggle" aria-expanded="false" aria-controls="site-nav">
        <span class="material-symbols-outlined" aria-hidden="true">menu</span> Menu
      </button>
      <nav class="nav" id="site-nav" aria-label="Primary">
        <a href="/color-contrast-checker/">Contrast</a>
        <a href="/hex-to-rgb/">Converter</a>
        <a href="/color-shades-generator/">Shades</a>
        <a href="/color-palette-generator/">Palette</a>
        <a href="/gradient-generator/">Gradient</a>
        <a href="/color-palettes/">Browse</a>
        <a href="/blog/" aria-current="true">Blog</a>
      </nav>
    </div>
  </header>

  <main id="main" class="blog-article">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a> › <a href="/blog/">Blog</a> › <span>${article.category}</span>
    </nav>
    <article>
      <header class="article-header">
        <span class="article-category">${article.category}</span>
        <h1>${article.title}</h1>
        <div class="article-meta">
          <span>Published October 18, 2026</span> · <span>${article.readTime}</span>
        </div>
        <p class="article-lead">${article.metaDesc}</p>
      </header>
      <div class="article-body">
        ${article.content}
      </div>
      <footer class="article-cta">
        <h3>${article.toolCta.title}</h3>
        <p>${article.toolCta.desc}</p>
        <a href="${article.toolCta.url}" class="btn btn--primary">
          <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
          ${article.toolCta.btnText}
        </a>
      </footer>
    </article>
  </main>

  <footer class="site-footer">
    <div class="site-footer__inner">
      <span class="site-footer__brand">Chroma Palette</span>
      <nav class="site-footer__nav" aria-label="Footer">
        <a href="/color-contrast-checker/">Contrast</a>
        <a href="/hex-to-rgb/">Converter</a>
        <a href="/color-shades-generator/">Shades</a>
        <a href="/color-palette-generator/">Palette</a>
        <a href="/gradient-generator/">Gradient</a>
        <a href="/color-palettes/">Palettes</a>
        <a href="/blog/">Blog</a>
        <a href="/about/">About</a>
        <a href="/contact/">Contact</a>
        <a href="/privacy-policy/">Privacy Policy</a>
        <a href="/terms/">Terms</a>
      </nav>
      <small>Copyright <span id="year"></span> Chroma Palette. All colors are processed locally in your browser.</small>
      <span class="site-footer__watermark">by msyahya</span>
    </div>
  </footer>

  <script>
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');
    if (navToggle && nav) {
      navToggle.addEventListener('click', () => {
        const open = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!open));
        nav.classList.toggle('is-open', !open);
      });
    }
    document.getElementById('year').textContent = new Date().getFullYear();
  </script>
</body>
</html>`;
}

// Generate article files
if (!fs.existsSync(BLOG_DIR)) fs.mkdirSync(BLOG_DIR, { recursive: true });

newArticles.forEach(art => {
  const artDir = path.join(BLOG_DIR, art.slug);
  if (!fs.existsSync(artDir)) fs.mkdirSync(artDir, { recursive: true });
  fs.writeFileSync(path.join(artDir, 'index.html'), buildArticleHtml(art), 'utf-8');
  console.log('Created: blog/' + art.slug + '/index.html');
});

// Update blog/index.html — insert new cards before </section>
const blogIndexPath = path.join(BLOG_DIR, 'index.html');
let blogIndex = fs.readFileSync(blogIndexPath, 'utf-8');

const newCards = newArticles.map(art =>
  '\n    <a href="/blog/' + art.slug + '/" class="blog-card">\n' +
  '      <span class="blog-card__category">' + art.category + '</span>\n' +
  '      <h2 class="blog-card__title">' + art.title + '</h2>\n' +
  '      <p class="blog-card__desc">' + art.metaDesc + '</p>\n' +
  '      <div class="blog-card__meta">\n' +
  '        <span>' + art.readTime + '</span>\n' +
  '        <span class="blog-card__meta-link">\n' +
  '          Read article <span class="material-symbols-outlined" style="font-size:18px;">arrow_forward</span>\n' +
  '        </span>\n' +
  '      </div>\n' +
  '    </a>'
).join('\n');

blogIndex = blogIndex.replace('</section>', newCards + '\n    </section>');
fs.writeFileSync(blogIndexPath, blogIndex, 'utf-8');
console.log('Updated: blog/index.html with 6 new cards');

// Update sitemap.xml
const sitemapPath = path.join(ROOT_DIR, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapPath, 'utf-8');
const newSitemapEntries = newArticles.map(art =>
  '  <url><loc>https://www.chromapalette.com/blog/' + art.slug + '/</loc><lastmod>2026-10-18</lastmod></url>'
).join('\n');
sitemap = sitemap.replace('</urlset>', newSitemapEntries + '\n</urlset>');
fs.writeFileSync(sitemapPath, sitemap, 'utf-8');
console.log('Updated: sitemap.xml');

console.log('\nDone! 6 new articles generated successfully.');
