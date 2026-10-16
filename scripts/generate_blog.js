const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT_DIR, 'blog');

const articles = [
  {
    slug: 'wcag-contrast-ratio-explained',
    category: 'Accessibility',
    title: 'WCAG Contrast Ratio Explained: The Formulas Behind Accessible Color',
    metaDesc: 'Learn how the WCAG 2.2 contrast ratio is calculated using relative luminance, what 4.5:1 and 7:1 thresholds mean, and how to apply them to real UI components.',
    readTime: '7 min read',
    datePublished: '2026-10-16',
    toolCta: {
      title: 'Verify Your Color Pair Instantly',
      desc: 'Check any text and background color combination against WCAG 2.2 AA and AAA standards with live visual previews.',
      btnText: 'Open Color Contrast Checker',
      url: '/color-contrast-checker/'
    },
    content: `
      <h2>Why Contrast Isn't Just "Brightness"</h2>
      <p>When designers inspect colors visually, our perception is notoriously subjective. An interface element that appears crisp on an OLED monitor in a darkened studio may become utterly unreadable when viewed on a budget smartphone under harsh midday sunlight. For the estimated 300 million individuals globally living with color vision deficiency, and over 2.2 billion people experiencing near or distance vision impairment, readability is not an aesthetic preference—it is a barrier to accessing digital services.</p>
      
      <p>To eliminate guesswork, the World Wide Web Consortium (W3C) established mathematical definitions in the <strong>Web Content Accessibility Guidelines (WCAG) 2.2</strong>. Rather than relying on how colors feel, WCAG measures the physical relationship between foreground and background light output through a metric known as <strong>relative luminance</strong>.</p>

      <div class="callout">
        <p><strong>The Core Concept:</strong> Contrast ratio is expressed as a number from <code>1:1</code> (identical colors, zero contrast) to <code>21:1</code> (pure black against pure white). A higher ratio indicates a greater difference in perceived light emission between the two surfaces.</p>
      </div>

      <h2>The Relative Luminance Formula Explained</h2>
      <p>The human eye is not equally sensitive to all wavelengths of light. We have an abundance of green-sensitive cone photoreceptors, while blue photoreceptors are far less sensitive. Because of this biological reality, pure green looks significantly brighter than pure blue, even when both are set to full 100% saturation.</p>

      <p>To compute the contrast ratio between two colors, WCAG first converts both sRGB color channels into linear relative luminance ($L$), ranging from <code>0.0</code> (absolute black) to <code>1.0</code> (clean white). The conversion requires two mathematical stages:</p>

      <h3>Stage 1: sRGB Channel Linearization</h3>
      <p>Computer monitors apply gamma correction (typically gamma 2.2) when displaying digital colors. To obtain real-world light output, each 8-bit channel ($R$, $G$, $B$ divided by 255) must be decompressed back to linear space:</p>
      <pre><code>// For channel value C in range 0.0 to 1.0:
if (C <= 0.04045) {
  C_linear = C / 12.92;
} else {
  C_linear = Math.pow((C + 0.055) / 1.055, 2.4);
}</code></pre>

      <h3>Stage 2: Weighted Spectral Summation</h3>
      <p>Once $R$, $G$, and $B$ are linearized, they are combined using coefficients that model human photopic vision:</p>
      <pre><code>L = 0.2126 * R_linear + 0.7152 * G_linear + 0.0722 * B_linear</code></pre>

      <p>Notice that green contributes over <strong>71.5%</strong> of the perceived luminance, whereas blue contributes only <strong>7.2%</strong>. This explains why dark blue on black is almost invisible, while yellow or cyan on black provides extreme contrast.</p>

      <h3>Stage 3: The Contrast Ratio Formula</h3>
      <p>Once you calculate $L_1$ (the lighter color) and $L_2$ (the darker color), the ratio is calculated by adding an ambient light offset of <code>0.05</code> to both terms:</p>
      <pre><code>Contrast Ratio = (L1 + 0.05) / (L2 + 0.05)</code></pre>
      <p>The <code>+ 0.05</code> represents flare and internal eye reflections (veiling glare), ensuring the formula does not divide by zero and accurately reflects real-world optics.</p>

      <h2>WCAG 2.2 AA vs AAA Requirements Matrix</h2>
      <p>WCAG organizes conformance into levels: <strong>Level AA</strong> is the internationally recognized benchmark enforced by laws like the US Americans with Disabilities Act (ADA) and European EN 301 549. <strong>Level AAA</strong> represents an enhanced, aspirational standard for specialized readability.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Element Type</th>
              <th>Specification</th>
              <th>Level AA Minimum</th>
              <th>Level AAA Minimum</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Normal Body Text</strong></td>
              <td>Paragraphs, inputs, labels under 18pt (24px) or 14pt bold (18.66px)</td>
              <td><strong>4.5 : 1</strong></td>
              <td><strong>7.0 : 1</strong></td>
            </tr>
            <tr>
              <td><strong>Large Headings</strong></td>
              <td>Text ≥ 18pt (24px) regular weight or ≥ 14pt bold (18.66px)</td>
              <td><strong>3.0 : 1</strong></td>
              <td><strong>4.5 : 1</strong></td>
            </tr>
            <tr>
              <td><strong>UI Components</strong></td>
              <td>Button borders, checkboxes, toggle switches, card outlines</td>
              <td><strong>3.0 : 1</strong></td>
              <td>Not defined (3:1 holds)</td>
            </tr>
            <tr>
              <td><strong>Focus Indicators</strong></td>
              <td>Outlines active during keyboard tab navigation (WCAG 2.4.11)</td>
              <td><strong>3.0 : 1</strong></td>
              <td><strong>3.0 : 1</strong></td>
            </tr>
            <tr>
              <td><strong>Incidental / Decorative</strong></td>
              <td>Inactive buttons, brand logos, pure background shapes</td>
              <td>Exempt</td>
              <td>Exempt</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Non-Text Contrast: The Overlooked WCAG 1.4.11 Rule</h2>
      <p>A frequent compliance trap in modern web development is focusing exclusively on typography while neglecting interactive user interface boundaries. Under WCAG 2.2 Success Criterion 1.4.11, graphical objects and user interface components must achieve at least <strong>3:1 contrast</strong> against adjacent surfaces.</p>
      
      <p>This requirement applies directly to:</p>
      <ul>
        <li><strong>Form Input Outlines:</strong> An unselected input field surrounded by a 1px border of <code>#E2E8F0</code> on a white background (<code>#FFFFFF</code>) produces a ratio of only <code>1.26:1</code>. This is an immediate WCAG failure unless the input has a distinct background color.</li>
        <li><strong>Iconography:</strong> Standalone icons that convey meaning (like a shopping bag, search magnifying glass, or close modal 'X') must achieve 3:1. Icons accompanied by visible text labels are exempt.</li>
        <li><strong>Focus Rings:</strong> When a user tabs through the interface using a keyboard, the focus ring must clearly stand out against both the component and the surrounding background.</li>
      </ul>

      <h2>4 Common Contrast Mistakes Designers Make</h2>
      <ol>
        <li><strong>Faint Form Placeholders:</strong> Designers often style placeholder text in light gray (e.g. <code>#94A3B8</code> on white, which is <code>2.4:1</code>). Because placeholders often contain critical field instructions, they must meet 4.5:1, or better yet, be paired with persistent visible labels.</li>
        <li><strong>Disabled Button Traps:</strong> While WCAG officially exempts disabled components, making them too faint confuses users into wondering if the button exists or if the app is frozen.</li>
        <li><strong>Overlaid Text on Dynamic Imagery:</strong> Placing white text directly over hero imagery without an underlying semi-opaque scrim or gradient overlay inevitably leads to contrast failures as different screen resolutions shift text over bright image regions.</li>
        <li><strong>Ignoring Dark Mode Inversion:</strong> A color pair that passes in light mode (e.g. Navy on Light Blue) will fail if naively inverted without recalibrating saturation and lightness values.</li>
      </ol>

      <h2>Practical Implementation in JavaScript</h2>
      <p>Here is the standard mathematical implementation used in client-side contrast checking tools:</p>

      <pre><code>function getLuminance(r, g, b) {
  const [R, G, B] = [r, g, b].map(val => {
    val /= 255;
    return val <= 0.04045 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function getContrastRatio(rgb1, rgb2) {
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}</code></pre>

      <p>Understanding these formulas empowers you to design inclusive, legally compliant digital products without compromising aesthetic beauty. Use our dedicated tools to test, convert, and generate harmonious, accessible color systems instantly.</p>
    `
  },
  {
    slug: 'hex-vs-rgb-vs-hsl',
    category: 'CSS & Code',
    title: 'HEX vs RGB vs HSL: When to Use Each Color Format in CSS',
    metaDesc: 'Compare HEX, RGB, and HSL color formats in modern web design. Understand the pros and cons of each, how they calculate color, and when to use them in CSS.',
    readTime: '6 min read',
    datePublished: '2026-10-16',
    toolCta: {
      title: 'Convert Between Formats Instantly',
      desc: 'Seamlessly translate any color between HEX, RGB, and HSL with live synchronization, color pickers, and one-click copy.',
      btnText: 'Open HEX / RGB / HSL Converter',
      url: '/hex-to-rgb/'
    },
    content: `
      <h2>Three Dialects of the Same Light</h2>
      <p>Every pixel on a digital display generates light through tiny subpixels: Red, Green, and Blue. In web styling, developers have multiple notations to command these subpixels. Whether you write <code>#2563EB</code>, <code>rgb(37, 99, 235)</code>, or <code>hsl(221, 83%, 53%)</code>, your browser converts the value into the identical emission of photons.</p>

      <p>Yet, choosing the right color format is not merely a syntactic habit. The format you choose determines how easily your design system can be maintained, how intuitively you can build programmatic hover states, and how cleanly you can manage theming in modern CSS architectures.</p>

      <h2>1. Hexadecimal Color Codes (HEX)</h2>
      <p>HEX notation is the veteran of the web. It is a base-16 representation of the three color channels packed into a single string prefixed with a hash symbol. Each channel receives two hexadecimal digits ranging from <code>00</code> (0 in decimal) to <code>FF</code> (255 in decimal).</p>

      <pre><code>/* Standard 6-digit syntax: #RRGGBB */
.button {
  background-color: #2563eb; /* Red: 0x25 (37), Green: 0x63 (99), Blue: 0xEB (235) */
}

/* 3-digit shorthand syntax: expands #RGB to #RRGGBB */
.card {
  background-color: #fff; /* Expands to #ffffff */
}

/* 8-digit syntax with alpha: #RRGGBBAA */
.overlay {
  background-color: #00000080; /* Black with 50% opacity (0x80 = 128 / 255) */
}</code></pre>

      <h3>Strengths of HEX:</h3>
      <ul>
        <li><strong>Compact Footprint:</strong> 6 to 7 characters makes it the shortest string format, ideal for JSON design tokens, Figma handoffs, and bundle size efficiency.</li>
        <li><strong>Universal Ecosystem Compatibility:</strong> Every graphic design software, 3D engine, and mobile SDK parses HEX without hesitation.</li>
      </ul>

      <h3>Weaknesses of HEX:</h3>
      <ul>
        <li><strong>Zero Human Readability:</strong> Looking at <code>#8B5CF6</code>, virtually no designer can mentally determine its hue, saturation, or lightness without memorization.</li>
        <li><strong>Terrible for Math:</strong> Creating a hover state that is "10% darker" requires third-party preprocessors or manual color picker lookups.</li>
      </ul>

      <h2>2. Red, Green, Blue (RGB & RGBA)</h2>
      <p>RGB notation represents color as three integer values ranging from <code>0</code> to <code>255</code>. Modern CSS Color Module Level 4 allows both legacy comma-separated syntax and modern space-separated syntax with a forward-slash for alpha transparency:</p>

      <pre><code>/* Legacy comma syntax */
.badge {
  background-color: rgba(37, 99, 235, 0.15);
}

/* Modern CSS Color 4 syntax */
.badge-modern {
  background-color: rgb(37 99 235 / 15%);
}</code></pre>

      <h3>Strengths of RGB:</h3>
      <ul>
        <li><strong>Direct Hardware Alignment:</strong> RGB values map 1:1 with canvas pixel buffers, WebGL shaders, and native display buffers.</li>
        <li><strong>Dynamic Manipulation:</strong> In JavaScript, iterating over raw RGB integers is computationally trivial compared to parsing hexadecimal strings.</li>
      </ul>

      <h3>Weaknesses of RGB:</h3>
      <ul>
        <li>Like HEX, RGB remains unintuitive for aesthetic adjustments. Increasing lightness requires increasing all three channels non-linearly while attempting not to distort the hue.</li>
      </ul>

      <h2>3. Hue, Saturation, Lightness (HSL & HSLA)</h2>
      <p>HSL was designed specifically to align with human psychological perception. Rather than asking "how much red voltage do I send to the diode?", HSL asks three intuitive questions:</p>
      <ul>
        <li><strong>Hue (0° to 360°):</strong> What color is it on the 360-degree color wheel? (0° = Red, 120° = Green, 240° = Blue).</li>
        <li><strong>Saturation (0% to 100%):</strong> How intense or pure is the color? (0% is completely grayscale, 100% is neon pure).</li>
        <li><strong>Lightness (0% to 100%):</strong> How much white or black is mixed in? (0% is solid black, 50% is the pure tonal base, 100% is pure white).</li>
      </ul>

      <pre><code>/* HSL Syntax: hsl(Hue Saturation% Lightness% / Alpha) */
:root {
  --brand-h: 221;
  --brand-s: 83%;
  --brand-l: 53%;
  
  --primary: hsl(var(--brand-h) var(--brand-s) var(--brand-l));
  /* Effortless hover state: simply drop lightness by 8% */
  --primary-hover: hsl(var(--brand-h) var(--brand-s) calc(var(--brand-l) - 8%));
  /* Subdued background: drop saturation and raise lightness */
  --primary-subtle: hsl(var(--brand-h) 40% 96%);
}</code></pre>

      <h2>Format Comparison Matrix</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Format</th>
              <th>Example Syntax</th>
              <th>Alpha Transparency</th>
              <th>Intuitive Tweaking</th>
              <th>Primary Recommendation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>HEX</strong></td>
              <td><code>#2563eb</code></td>
              <td>Yes (8-digit)</td>
              <td>Very Low</td>
              <td>Static Design Tokens, Figma Sync</td>
            </tr>
            <tr>
              <td><strong>RGB</strong></td>
              <td><code>rgb(37 99 235)</code></td>
              <td>Yes (<code>/ alpha</code>)</td>
              <td>Low</td>
              <td>Canvas manipulation, JS pixel math</td>
            </tr>
            <tr>
              <td><strong>HSL</strong></td>
              <td><code>hsl(221 83% 53%)</code></td>
              <td>Yes (<code>/ alpha</code>)</td>
              <td><strong>Very High</strong></td>
              <td>Design Systems, CSS Variables, Theming</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Which One Should You Choose Today?</h2>
      <p>For most modern web development, the optimal strategy combines <strong>HEX</strong> for your foundational raw tokens (e.g. Tailwind configuration or brand guide JSON) and <strong>HSL</strong> (or emerging <strong>OKLCH</strong>) for runtime CSS Custom Properties. HSL makes generating dynamic hover states, active states, and dark mode transitions effortless without bloating your stylesheet with hundreds of manually hard-coded colors.</p>
    `
  },
  {
    slug: 'accessible-color-palette',
    category: 'Design Systems',
    title: 'How to Build an Accessible Color Palette for UI Design',
    metaDesc: 'Step-by-step guide to building a WCAG 2.2 compliant color palette. Learn to establish base hues, create balanced tonal ramps, assign semantic roles, and test contrast.',
    readTime: '8 min read',
    datePublished: '2026-10-16',
    toolCta: {
      title: 'Generate Harmonious Palettes in Seconds',
      desc: 'Lock your brand color, explore complementary and triadic harmonies, and verify every shade against WCAG standards.',
      btnText: 'Try Color Palette Generator',
      url: '/color-palette-generator/'
    },
    content: `
      <h2>Why Accessibility Starts With Color Architecture</h2>
      <p>In digital product design, accessibility is too often treated as a reactive audit: after weeks of UI design and coding, an automated accessibility scanner flags thirty contrast errors. Designers are forced into an awkward scramble, darkening buttons and shifting text tones until the mockups look muddy and off-brand.</p>

      <p>The solution is to design accessibility directly into the palette from day one. When your color palette is built on an organized tonal foundation, compliant contrast is guaranteed by mathematical relationship rather than constant manual verification.</p>

      <h2>Step 1: Define Your Core Brand Hue</h2>
      <p>Every design system begins with a primary brand anchor. When choosing this initial color, evaluate its perceptual versatility. Highly vibrant fluorescent greens or pure yellows are visually striking in print, but as digital primary actions, they struggle because white text placed over them produces severe contrast failures.</p>

      <div class="callout">
        <p><strong>Pro-Tip:</strong> If your brand identity requires a light or hyper-vibrant hue (like electric yellow), designate it as an accent or surface badge, and pair it with a deep slate or navy for primary interactive buttons where text contrast is paramount.</p>
      </div>

      <h2>Step 2: Construct Perceptually Uniform Tonal Ramps</h2>
      <p>A single brand color is insufficient to construct an interface. You need a systematic scale spanning from near-white (for subtle container surfaces) to near-black (for high-emphasis text and active borders). Modern design frameworks (like Tailwind CSS and Radix) adopt a 10-step or 11-step numerical scale:</p>

      <ul>
        <li><strong>50:</strong> Subtle background washes, hover tints on white surfaces.</li>
        <li><strong>100 – 200:</strong> Component container backgrounds, secondary tags, input focus backgrounds.</li>
        <li><strong>300 – 400:</strong> Disabled borders, decorative dividing lines, placeholder text.</li>
        <li><strong>500 – 600:</strong> Default primary button backgrounds, link colors, key interactive controls.</li>
        <li><strong>700 – 800:</strong> Hover and pressed states for buttons, high-contrast headings on light backgrounds.</li>
        <li><strong>900 – 950:</strong> Primary body text, high-emphasis icons, dark-mode surfaces.</li>
      </ul>

      <p>Use our <a href="/color-shades-generator/">Color Shades Generator</a> to produce this scale systematically while preserving consistent hue angles across the spectrum.</p>

      <h2>Step 3: Establish Neutral Scales (Grays with Personality)</h2>
      <p>Pure mechanical gray (<code>#808080</code>) feels sterile and dead in digital interfaces. Exceptional design systems infuse their neutrals with a minute touch of the brand hue or a complementary undertone:</p>

      <ul>
        <li><strong>Cool Slate:</strong> Neutrals tinted with blue/cyan. Promotes an atmosphere of technological precision, security, and enterprise efficiency.</li>
        <li><strong>Warm Stone:</strong> Neutrals tinted with amber/brown. Creates an editorial, organic, or hospitable ambiance.</li>
        <li><strong>Neutral Zinc:</strong> Neutrals with minimal chroma. Ideal when the content itself (e.g. photos in an e-commerce catalog) must be the sole focus.</li>
      </ul>

      <h2>Step 4: Architect Semantic Functional Roles</h2>
      <p>Every interface requires feedback states that communicate status instantly across cultural boundaries:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Semantic Role</th>
              <th>Standard Hue</th>
              <th>Light Surface Background</th>
              <th>Foreground / Action</th>
              <th>Target WCAG Ratio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Success</strong></td>
              <td>Emerald / Green (~145°–160°)</td>
              <td>Green-50 (<code>#ECFDF5</code>)</td>
              <td>Green-700 (<code>#047857</code>)</td>
              <td>≥ 4.5:1 on light surface</td>
            </tr>
            <tr>
              <td><strong>Warning</strong></td>
              <td>Amber / Orange (~35°–45°)</td>
              <td>Amber-50 (<code>#FFFBEB</code>)</td>
              <td>Amber-800 (<code>#92400E</code>)</td>
              <td>≥ 4.5:1 on light surface</td>
            </tr>
            <tr>
              <td><strong>Danger / Error</strong></td>
              <td>Ruby / Red (~0°–15°)</td>
              <td>Red-50 (<code>#FEF2F2</code>)</td>
              <td>Red-700 (<code>#B91C1C</code>)</td>
              <td>≥ 4.5:1 on light surface</td>
            </tr>
            <tr>
              <td><strong>Info</strong></td>
              <td>Sky / Cyan (~195°–215°)</td>
              <td>Sky-50 (<code>#F0F9FF</code>)</td>
              <td>Sky-700 (<code>#0369A1</code>)</td>
              <td>≥ 4.5:1 on light surface</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Step 5: The Contrast Matrix Pairing Rule</h2>
      <p>The definitive test of a robust design system is establishing explicit <strong>pairing rules</strong> so team members never have to guess whether a color combination is accessible:</p>

      <ul>
        <li><strong>The 600 Rule:</strong> Any text using shade <strong>700, 800, 900, or 950</strong> is guaranteed to meet WCAG AA (4.5:1+) when placed on white or shade <strong>50</strong>.</li>
        <li><strong>White Text Rule:</strong> White text (<code>#FFFFFF</code>) can only be placed on shade <strong>600 or darker</strong>. Shades 500 and lower require dark text.</li>
        <li><strong>Component Boundary Rule:</strong> Form inputs and interactive cards must use at least shade <strong>300</strong> on white backgrounds to ensure the 3:1 non-text contrast criterion is satisfied.</li>
      </ul>

      <p>By defining these programmatic boundaries, your design and engineering teams can ship high-velocity features with complete confidence in digital accessibility.</p>
    `
  },
  {
    slug: 'css-gradients-linear-vs-radial',
    category: 'CSS & Styling',
    title: 'CSS Gradients: Linear vs Radial — A Complete Guide with Examples',
    metaDesc: 'Master linear-gradient() and radial-gradient() in CSS. Learn syntax, angles, color stops, midpoint hints, and practical tips for clean, accessible web gradients.',
    readTime: '7 min read',
    datePublished: '2026-10-16',
    toolCta: {
      title: 'Design CSS Gradients Visually',
      desc: 'Build linear and radial gradients with interactive sliders, adjust angles, position color stops, and export production-ready CSS.',
      btnText: 'Open CSS Gradient Generator',
      url: '/gradient-generator/'
    },
    content: `
      <h2>Gradients in Modern Interface Design</h2>
      <p>CSS gradients have traveled a long stylistic road. In the early 2010s, harsh skeuomorphic gradients attempted to mimic bevels, metallic sheen, and glossy plastic buttons. Today, modern digital product design uses gradients with surgical subtlety: soft ambient glows behind cards, glassmorphic backdrop sheen, and organic lighting that breathes life into dark mode interfaces.</p>

      <p>In CSS, gradients are generated mathematically by the browser engine as <code>&lt;image&gt;</code> data types. Because they are vector-drawn at runtime, they scale infinitely with zero pixelation and require zero network image bandwidth.</p>

      <h2>1. The Linear Gradient: Directional Flow</h2>
      <p>A linear gradient transitions colors smoothly along a straight axis. The syntax consists of an optional direction followed by two or more color stops:</p>

      <pre><code>/* Syntax */
linear-gradient( [ &lt;angle&gt; | to &lt;side-or-corner&gt; ]?, &lt;color-stop-list&gt; )</code></pre>

      <h3>Direction Specifications</h3>
      <ul>
        <li><strong>Keyword Directions:</strong> <code>to right</code>, <code>to bottom</code>, <code>to bottom right</code>. (Note: always include the word <code>to</code>; legacy syntax without <code>to</code> used opposite inversion).</li>
        <li><strong>Precise Angles:</strong> <code>0deg</code> points straight upward (to top), <code>90deg</code> points to the right, <code>180deg</code> points downward, and <code>135deg</code> points diagonally to the bottom-right.</li>
      </ul>

      <pre><code>/* Diagonal modern card sheen */
.card-gradient {
  background: linear-gradient(135deg, #2563eb, #7c3aed);
}

/* Three-stop gradient with distinct positioning */
.sunset-accent {
  background: linear-gradient(to right, #f43f5e 0%, #fb923c 50%, #facc15 100%);
}</code></pre>

      <h2>2. The Radial Gradient: Spherical and Focal Glows</h2>
      <p>A radial gradient radiates outward from a central focal point, resembling a spotlight, circular ripple, or celestial glow. Its syntax offers granular control over shape, size, and origin:</p>

      <pre><code>/* Syntax */
radial-gradient( [ &lt;shape&gt; || &lt;size&gt; ]? [ at &lt;position&gt; ]?, &lt;color-stop-list&gt; )</code></pre>

      <h3>Key Radial Parameters:</h3>
      <ul>
        <li><strong>Shape:</strong> <code>circle</code> (maintains a strict 1:1 circular aspect ratio regardless of container dimensions) or <code>ellipse</code> (stretches to match the container's rectangular proportions).</li>
        <li><strong>Positioning:</strong> Specified via <code>at &lt;x&gt; &lt;y&gt;</code>, such as <code>at center</code>, <code>at top left</code>, or precise coordinates like <code>at 20% 40%</code>.</li>
        <li><strong>Extents:</strong> Sizing keywords like <code>closest-side</code>, <code>farthest-side</code>, <code>closest-corner</code>, or <code>farthest-corner</code> dictate where the outer edge terminates.</li>
      </ul>

      <pre><code>/* Subtle spotlight glow behind hero heading */
.hero-glow {
  background: radial-gradient(circle at 50% 20%, rgba(37, 99, 235, 0.15) 0%, transparent 70%);
}</code></pre>

      <h2>The "Gray Dead Zone" and How to Fix It</h2>
      <p>A classic visual flaw in CSS gradients occurs when transitioning between two distant complementary hues on the color wheel (for example, vibrant blue to vibrant orange). If you simply write:</p>
      <pre><code>background: linear-gradient(to right, #0055ff, #ff8800);</code></pre>
      <p>The midpoint often looks like muddy, washed-out brownish gray. This happens because standard CSS historically interpolates color channels linearly through the sRGB gamut, passing directly through the desaturated middle of the color cube.</p>

      <div class="callout">
        <p><strong>The Fix:</strong> Insert an intentional intermediate color stop (an analogous hue like violet or golden amber) at <code>50%</code>, or take advantage of modern CSS Color 4 interpolation hints: <code>linear-gradient(in oklab to right, #0055ff, #ff8800)</code>.</p>
      </div>

      <h2>4 Production-Ready Gradient Snippets</h2>

      <h3>1. Minimal Glass Button Sheen</h3>
      <pre><code>.glass-button {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 100%);
  border: 1px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
}</code></pre>

      <h3>2. Vibrant Dark Mode Mesh Glow</h3>
      <pre><code>.dark-ambient-bg {
  background-color: #0b132b;
  background-image: 
    radial-gradient(at 0% 0%, rgba(59, 130, 246, 0.25) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(139, 92, 246, 0.2) 0px, transparent 50%);
}</code></pre>

      <h3>3. Subtle Card Top Border Highlight</h3>
      <pre><code>.card-sheen {
  border-top: 1px solid transparent;
  background: 
    linear-gradient(#1e293b, #1e293b) padding-box,
    linear-gradient(90deg, #38bdf8, #818cf8, #c084fc) border-box;
}</code></pre>

      <h2>Accessibility Rules for Gradient Backgrounds</h2>
      <p>Gradients look stunning, but placing text over a multi-colored background introduces accessibility risks. Under WCAG 2.2, your text must satisfy the <strong>4.5:1 contrast requirement across the entire gradient area</strong>.</p>
      <p>If your gradient transitions from deep navy (luminance 0.02) to pale sky blue (luminance 0.65), white text may achieve a stellar 12:1 contrast on the left side, yet fall to an illegal 1.8:1 on the right side. Always test text contrast against the <em>lightest point</em> for white text, and against the <em>darkest point</em> for black text.</p>
    `
  },
  {
    slug: 'contrast-checker-aa-vs-aaa',
    category: 'Accessibility',
    title: 'Color Contrast AA vs AAA: What\'s the Difference and Which Should You Target?',
    metaDesc: 'Understand the practical differences between WCAG Level AA and Level AAA contrast requirements, legal standards worldwide, and when to strive for AAA in your designs.',
    readTime: '6 min read',
    datePublished: '2026-10-16',
    toolCta: {
      title: 'Audit Your Palette Against AA and AAA',
      desc: 'Test foreground and background combinations instantly with live pass/fail badges for normal text, large headings, and interface components.',
      btnText: 'Run Contrast Checker',
      url: '/color-contrast-checker/'
    },
    content: `
      <h2>The Three Conformance Levels of WCAG</h2>
      <p>The Web Content Accessibility Guidelines establish three tiers of accessibility conformance: <strong>Level A</strong>, <strong>Level AA</strong>, and <strong>Level AAA</strong>. In the realm of color contrast, Level A does not actually mandate a specific numerical ratio (it merely forbids relying solely on color to convey information). Consequently, digital product teams must choose their benchmark between Level AA and Level AAA.</p>

      <p>Understanding the exact requirements, technical formulas, and legal implications of both tiers allows your team to balance visual creativity with genuine inclusivity.</p>

      <h2>Level AA vs Level AAA: Direct Numerical Breakdown</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Criteria Category</th>
              <th>Threshold Description</th>
              <th>Level AA Requirement</th>
              <th>Level AAA Requirement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Standard Text</strong></td>
              <td>Body paragraphs, captions, input labels (&lt; 18pt or &lt; 14pt bold)</td>
              <td><strong>4.5 : 1</strong></td>
              <td><strong>7.0 : 1</strong></td>
            </tr>
            <tr>
              <td><strong>Large Text</strong></td>
              <td>Headings ≥ 18pt (24px) or bold text ≥ 14pt (18.66px)</td>
              <td><strong>3.0 : 1</strong></td>
              <td><strong>4.5 : 1</strong></td>
            </tr>
            <tr>
              <td><strong>UI Elements (SC 1.4.11)</strong></td>
              <td>Interactive button borders, icons, form field outlines</td>
              <td><strong>3.0 : 1</strong></td>
              <td>3.0 : 1 (no separate AAA)</td>
            </tr>
            <tr>
              <td><strong>Incidental / Inactive</strong></td>
              <td>Disabled buttons, decorative images, logotypes</td>
              <td>Exempt</td>
              <td>Exempt</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Why Was Level AAA Created?</h2>
      <p>Level AA's <code>4.5:1</code> ratio was mathematically calibrated to compensate for the moderate loss of contrast sensitivity typically experienced by people with approximately <strong>20/40 visual acuity</strong>. This visual level is common among older adults (due to optical changes like yellowing of the lens and pupil constriction) and individuals with mild to moderate low vision.</p>

      <p>Level AAA's <code>7.0:1</code> ratio, on the other hand, was formulated to serve users with vision loss equivalent to approximately <strong>20/80 visual acuity</strong>. For these users, reading standard 4.5:1 body copy often requires active screen magnification or custom high-contrast operating system overrides. A 7:1 ratio ensures effortless legibility even without assistive hardware magnification.</p>

      <h2>The Legal Landscape: What Do Laws Require?</h2>
      <p>Across the globe, digital accessibility legislation almost universally specifies <strong>WCAG 2.1 or 2.2 Level AA</strong> as the mandatory legal compliance standard:</p>
      <ul>
        <li><strong>United States:</strong> The Department of Justice (DOJ) Title II rule under the Americans with Disabilities Act (ADA) explicitly mandates WCAG 2.1 Level AA for state and local government web content. Federal agencies follow Section 508, which aligns with Level AA.</li>
        <li><strong>European Union:</strong> The European Accessibility Act (EAA) and EN 301 549 mandate WCAG Level AA across public and commercial digital platforms, including e-commerce, banking, and ticketing services.</li>
        <li><strong>Canada:</strong> The Accessible Canada Act (ACA) and provincial laws like AODA (Ontario) enforce Level AA compliance.</li>
      </ul>

      <div class="callout">
        <p><strong>Key Takeaway:</strong> Level AA is the global legal threshold. You are not legally required to meet Level AAA across your entire application to avoid legal exposure under the ADA or EAA.</p>
      </div>

      <h2>Can an Entire Design System Be 100% Level AAA?</h2>
      <p>The W3C's own official documentation notes that <em>"It is not recommended that Level AAA conformance be required as a general policy for entire sites because it is not possible to satisfy all Level AAA Success Criteria for some content."</em></p>

      <p>Requiring strict 7:1 contrast everywhere severely restricts color flexibility. For example, vibrant brand colors such as royal blue (<code>#2563EB</code>), emerald green (<code>#10B981</code>), or violet (<code>#7C3AED</code>) easily achieve 4.5:1 with white text, passing Level AA. However, to clear 7:1 against white, colors must be darkened until they look nearly black (e.g. Navy <code>#1E3A8A</code>), stripping away brand vibrancy.</p>

      <h2>The "Strategic AAA" Approach</h2>
      <p>Rather than demanding an all-or-nothing approach, industry-leading design systems adopt a pragmatic, tiered hierarchy:</p>
      <ol>
        <li><strong>Guarantee 100% Level AA Conformance:</strong> Every button, link, form input, and UI icon must strictly pass Level AA (4.5:1 for text, 3:1 for UI boundaries).</li>
        <li><strong>Elevate High-Volume Text to Level AAA:</strong> Ensure your core documentation, long-form articles, terms of service, and transactional receipts achieve 7:1 or higher (such as <code>#0F172A</code> on white, which delivers a massive <code>15.3:1</code>).</li>
        <li><strong>Elevate Critical Feedback to Level AAA:</strong> Error alert messages and security notifications should target 7:1 so urgent warnings are unmissable under any ambient conditions.</li>
      </ol>
    `
  },
  {
    slug: 'tints-and-shades-guide',
    category: 'Color Theory',
    title: 'Tints, Shades, and Tones: The Designer\'s Guide to Color Scales',
    metaDesc: 'Learn the true definitions of tints, shades, and tones in color theory. Discover how to create smooth color scales for UI design systems using HSL and mix methods.',
    readTime: '6 min read',
    datePublished: '2026-10-16',
    toolCta: {
      title: 'Build Complete Color Scales Instantly',
      desc: 'Generate tint and shade ramps from 50 to 950 with HSL and Mix modes, copy CSS variables, or export JSON tokens.',
      btnText: 'Open Color Shades Generator',
      url: '/color-shades-generator/'
    },
    content: `
      <h2>The Foundation of Color Variations</h2>
      <p>In everyday conversations, designers frequently use the words "tint", "shade", and "tone" interchangeably to mean "a variation of a color." In traditional pigment theory and digital color science, however, these three terms refer to mathematically distinct operations.</p>

      <div class="callout">
        <p><strong>The Core Distinctions:</strong></p>
        <ul>
          <li><strong>Tint:</strong> A pure color mixed with <em>white</em>. Lightness increases, saturation often decreases.</li>
          <li><strong>Shade:</strong> A pure color mixed with <em>black</em>. Lightness decreases, creating deep, rich shadows.</li>
          <li><strong>Tone:</strong> A pure color mixed with <em>gray</em> (both black and white). Reduces saturation while keeping perceived lightness relatively stable.</li>
        </ul>
      </div>

      <h2>Why Modern UI Frameworks Need Numeric Scales</h2>
      <p>Design systems do not exist in isolation; they are tools for teams of designers and developers collaborating on complex software interfaces. Naming colors subjectively (e.g. <code>$blue-light</code>, <code>$blue-lighter</code>, <code>$blue-very-light</code>) quickly breaks down when a new component requires an intermediate variation.</p>

      <p>Industry-standard frameworks like Tailwind CSS, Material Design 3, and Radix UI resolve this by adopting <strong>numeric scales</strong> (typically 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950). In this system:</p>
      <ul>
        <li><strong>Lower numbers (50–200):</strong> Represent high-lightness tints used for surface fills, card containers, and zebra stripes.</li>
        <li><strong>Middle numbers (500–600):</strong> Represent the primary brand base color used for buttons, checkboxes, and hero branding.</li>
        <li><strong>Higher numbers (700–950):</strong> Represent deep shades used for hover states, typography, and dark-mode backgrounds.</li>
      </ul>

      <h2>Two Computational Methods for Generating Scales</h2>

      <h3>Method 1: HSL Lightness Distribution</h3>
      <p>In HSL mode, you fix the <strong>Hue</strong> and <strong>Saturation</strong> coordinates and alter only the <strong>Lightness</strong> percentage across a curve (e.g. 96% down to 10%):</p>
      <pre><code>/* Pure HSL Ramp */
--blue-50:  hsl(221 83% 96%);
--blue-100: hsl(221 83% 90%);
--blue-500: hsl(221 83% 53%); /* Base */
--blue-700: hsl(221 83% 36%);
--blue-950: hsl(221 83% 14%);</code></pre>
      <p><strong>Pros:</strong> Hue remains mathematically pure across the entire scale.</p>
      <p><strong>Cons:</strong> Extremely light tints can look oversaturated (neon-like), while dark shades can lose perceived warmth.</p>

      <h3>Method 2: Perceptual Color Mixing (Pigment Simulation)</h3>
      <p>Instead of just sliding a mathematical lightness slider, the color is blended against pure white (for tints) and a deep neutral navy or black (for shades). This mirrors how an artist mixes oil paint on a canvas palette, gradually softening saturation as colors approach pure white.</p>

      <p>Our <a href="/color-shades-generator/">Color Shades Generator</a> lets you toggle between both modes instantly, allowing you to select the exact visual character that fits your product brand.</p>

      <h2>Mapping Scale Values to Interface Component States</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Scale Level</th>
              <th>Primary Role</th>
              <th>Interactive Component Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>50</strong></td>
              <td>Subtle Canvas Surface</td>
              <td>Active table row background, hover wash on white card</td>
            </tr>
            <tr>
              <td><strong>100</strong></td>
              <td>Container Wash</td>
              <td>Tag background, badge fill, notification alert background</td>
            </tr>
            <tr>
              <td><strong>200</strong></td>
              <td>Subtle Border</td>
              <td>Card dividers, table cell borders, disabled button surface</td>
            </tr>
            <tr>
              <td><strong>300</strong></td>
              <td>Active Boundary</td>
              <td>Form field outline (3:1 contrast on white), slider track</td>
            </tr>
            <tr>
              <td><strong>500</strong></td>
              <td>Brand Anchor</td>
              <td>Primary button fill, active checkbox, focused tab indicator</td>
            </tr>
            <tr>
              <td><strong>600</strong></td>
              <td>Hover Interactive</td>
              <td>Primary button hover state (darker by ~8% lightness)</td>
            </tr>
            <tr>
              <td><strong>700</strong></td>
              <td>Active / Pressed</td>
              <td>Button active click state, standalone text link on light background</td>
            </tr>
            <tr>
              <td><strong>900</strong></td>
              <td>High-Contrast Text</td>
              <td>Card title, primary body copy on 50/100 surfaces</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Exporting Clean CSS Custom Properties</h2>
      <p>Once your ramp is generated, declare it cleanly within your global stylesheet's <code>:root</code> selector. This allows instant global theming across your entire interface without search-and-replace headaches:</p>

      <pre><code>:root {
  --color-primary-50:  #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-200: #bfdbfe;
  --color-primary-300: #93c5fd;
  --color-primary-400: #60a5fa;
  --color-primary-500: #3b82f6; /* Base Brand */
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-800: #1e40af;
  --color-primary-900: #1e3a8a;
  --color-primary-950: #172554;
}</code></pre>
    `
  },
  {
    slug: 'color-theory-ui-designers',
    category: 'Color Theory',
    title: 'Color Theory for UI Designers: A Practical Introduction',
    metaDesc: 'A no-fluff guide to color theory for digital product designers. Master the color wheel, harmony formulas, psychology of color, and the 60-30-10 distribution rule.',
    readTime: '8 min read',
    datePublished: '2026-10-16',
    toolCta: {
      title: 'Generate Balanced Color Schemes',
      desc: 'Explore complementary, analogous, and triadic harmonies with instant lock controls and exportable CSS code.',
      btnText: 'Open Palette Generator',
      url: '/color-palette-generator/'
    },
    content: `
      <h2>Beyond Art Class: Color as Functional Architecture</h2>
      <p>Traditional art school color theory teaches you how to paint still lifes with oil on canvas. Digital user interface design, however, operates under entirely different constraints: interactive affordances, cognitive load, user attention, and accessibility compliance. In an app or website, color is not merely decoration—it is an informational navigational system.</p>

      <h2>The Digital Color Wheel (Additive RGB)</h2>
      <p>Traditional art uses the subtractive RYB (Red, Yellow, Blue) model. Digital screens, conversely, use the <strong>additive RGB model</strong>. Colors are arranged in a 360-degree circle based on wavelength:</p>
      <ul>
        <li><strong>0° / 360°:</strong> Red</li>
        <li><strong>60°:</strong> Yellow</li>
        <li><strong>120°:</strong> Green</li>
        <li><strong>180°:</strong> Cyan</li>
        <li><strong>240°:</strong> Blue</li>
        <li><strong>300°:</strong> Magenta</li>
      </ul>

      <h2>The 5 Essential Color Harmony Formulas</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Harmony Formula</th>
              <th>Wheel Relationship</th>
              <th>Visual Characteristic</th>
              <th>Best UI Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Monochromatic</strong></td>
              <td>Single hue, varying S & L</td>
              <td>Clean, unified, elegant, zero clash risk</td>
              <td>Enterprise dashboards, minimalist blogs, data-dense SaaS</td>
            </tr>
            <tr>
              <td><strong>Analogous</strong></td>
              <td>Adjacent hues (30°–45° apart)</td>
              <td>Gentle, harmonious, natural transitions</td>
              <td>Consumer apps, fitness trackers, content creation tools</td>
            </tr>
            <tr>
              <td><strong>Complementary</strong></td>
              <td>Opposite hues (180° apart)</td>
              <td>High energy, intense visual tension</td>
              <td>Key conversion CTA buttons on neutral backgrounds</td>
            </tr>
            <tr>
              <td><strong>Triadic</strong></td>
              <td>Three equidistant hues (120° apart)</td>
              <td>Vibrant, balanced, rich diversity</td>
              <td>Gaming interfaces, educational apps, illustrative landing pages</td>
            </tr>
            <tr>
              <td><strong>Split-Complementary</strong></td>
              <td>Base hue + two adjacent to its opposite</td>
              <td>Nuanced contrast with less visual vibration</td>
              <td>Complex dashboards with multi-category status filters</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Color Psychology in Interface Design</h2>
      <p>Colors evoke established cognitive associations shaped by biology, culture, and digital convention. Understanding these conventions ensures your interface feels intuitive:</p>

      <ul>
        <li><strong>Blue (Stability, Trust, Competence):</strong> The dominant color in fintech, enterprise cloud, and healthcare (e.g. Stripe, Salesforce). Users perceive blue as secure and unhurried.</li>
        <li><strong>Green (Growth, Confirmation, Safety):</strong> Universally associated with successful submissions, positive financial gains, and eco-friendly products.</li>
        <li><strong>Amber / Orange (Attention, Warmth, Warning):</strong> Stimulates optimism and urgency without the alarmist nature of red. Perfect for warning alerts, pending states, and promotional banners.</li>
        <li><strong>Red (Urgency, Passion, Destruction):</strong> Immediately triggers rapid saccadic eye movement. Reserve red strictly for critical validation errors, destructive actions (e.g. "Delete Database"), and vital alerts.</li>
      </ul>

      <h2>The Golden 60-30-10 Distribution Rule</h2>
      <p>One of the most effective principles adapted from interior design is the <strong>60-30-10 Rule</strong>. When creating a screen layout, distribute your color weight proportionally:</p>

      <ol>
        <li><strong>60% Dominant Neutral:</strong> Your primary background and canvas surfaces (typically clean whites, off-whites, or deep dark-mode slate). This gives the interface breathing room.</li>
        <li><strong>30% Structural Secondary:</strong> Surface cards, sidebars, navigation headers, and typography. This establishes visual hierarchy and structure.</li>
        <li><strong>10% Accent Call-to-Action:</strong> Your primary brand interactive color. Used exclusively on interactive triggers: primary buttons, active toggles, and notification badges.</li>
      </ol>

      <div class="callout">
        <p><strong>The Mistake to Avoid:</strong> If 50% of your screen is painted in your electric brand color, the user has no idea where to click. Color only guides attention when surrounded by generous neutral contrast.</p>
      </div>

      <h2>Accessible Pairing: Never Rely on Color Alone</h2>
      <p>WCAG 2.2 Success Criterion 1.4.1 (Use of Color) dictates that color must never be the single visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element.</p>
      
      <p>If an error occurs on a form input, do not simply change the border from gray to red. A user with deuteranopia (red-green color blindness) may see the border as identical olive gray. Always combine color with a second visual cue: an exclamation icon, descriptive error text, or an underline.</p>
    `
  },
  {
    slug: 'how-to-convert-hex-to-rgb',
    category: 'CSS & Code',
    title: 'How to Convert HEX to RGB (and Back) by Hand',
    metaDesc: 'Learn how hexadecimal color codes translate into RGB decimal numbers. Step-by-step breakdown of base-16 math, worked conversion examples, and JavaScript algorithms.',
    readTime: '5 min read',
    datePublished: '2026-10-16',
    toolCta: {
      title: 'Convert Colors Automatically',
      desc: 'Paste any HEX, RGB, or HSL color code and get instant, synchronized conversions with one-click copy.',
      btnText: 'Try HEX to RGB Converter',
      url: '/hex-to-rgb/'
    },
    content: `
      <h2>Why Understand Color Math?</h2>
      <p>Every developer has color pickers and browser DevTools at their fingertips. Why take five minutes to understand how hexadecimal colors convert to RGB decimal numbers by hand?</p>

      <p>Because demystifying base-16 notation transforms cryptic codes like <code>#3B82F6</code> from arbitrary strings into predictable data. You will be able to inspect code diffs and instantly recognize that <code>#F3F4F6</code> is a light gray, <code>#1E293B</code> is a dark navy, and <code>#EF4444</code> is an energetic red, without opening an inspector.</p>

      <h2>The Basics: What Does "Hexadecimal" Mean?</h2>
      <p>We count daily in <strong>decimal (base 10)</strong> using ten symbols: <code>0</code> through <code>9</code>. When we reach ten, we roll over into two digits (<code>10</code>).</p>

      <p><strong>Hexadecimal (base 16)</strong> uses sixteen symbols. To represent numbers from 10 to 15 with a single character, it uses letters A through F:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hex Digit</th>
              <td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Decimal Equivalent</th>
              <td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td><strong>10</strong></td><td><strong>11</strong></td><td><strong>12</strong></td><td><strong>13</strong></td><td><strong>14</strong></td><td><strong>15</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>In a standard 6-digit hex code <code>#RRGGBB</code>, the 6 characters break down into three 2-digit hex pairs: Red, Green, and Blue.</p>

      <h2>The Conversion Formula: HEX to RGB</h2>
      <p>To convert any 2-digit hex pair into a decimal number from 0 to 255, multiply the first digit by 16 and add the second digit:</p>

      <pre><code>Decimal Value = (First Digit * 16) + Second Digit</code></pre>

      <h3>Worked Example 1: Converting Tailwind Blue (#3B82F6)</h3>
      <ol>
        <li><strong>Red Channel (<code>3B</code>):</strong>
          <br>First digit: <code>3</code> (value 3)
          <br>Second digit: <code>B</code> (value 11)
          <br>Calculation: <code>(3 * 16) + 11 = 48 + 11 = <strong>59</strong></code>
        </li>
        <li><strong>Green Channel (<code>82</code>):</strong>
          <br>First digit: <code>8</code> (value 8)
          <br>Second digit: <code>2</code> (value 2)
          <br>Calculation: <code>(8 * 16) + 2 = 128 + 2 = <strong>130</strong></code>
        </li>
        <li><strong>Blue Channel (<code>F6</code>):</strong>
          <br>First digit: <code>F</code> (value 15)
          <br>Second digit: <code>6</code> (value 6)
          <br>Calculation: <code>(15 * 16) + 6 = 240 + 6 = <strong>246</strong></code>
        </li>
      </ol>

      <p>Result: <code>#3B82F6</code> becomes <code>rgb(59, 130, 246)</code>!</p>

      <h2>The Reverse Formula: RGB to HEX</h2>
      <p>To convert a decimal value (0 to 255) back to a 2-digit hex pair, use integer division and modulo (remainder) by 16:</p>
      <ul>
        <li><strong>First Digit:</strong> <code>Math.floor(value / 16)</code></li>
        <li><strong>Second Digit:</strong> <code>value % 16</code></li>
      </ul>

      <h3>Worked Example 2: Converting Emerald Green rgb(16, 185, 129)</h3>
      <ol>
        <li><strong>Red (16):</strong>
          <br><code>16 / 16 = 1</code> with remainder <code>0</code> → Hex pair: <code>10</code>
        </li>
        <li><strong>Green (185):</strong>
          <br><code>185 / 16 = 11</code> (which is letter <code>B</code>), with remainder <code>9</code> (<code>11 * 16 = 176; 185 - 176 = 9</code>) → Hex pair: <code>B9</code>
        </li>
        <li><strong>Blue (129):</strong>
          <br><code>129 / 16 = 8</code> with remainder <code>1</code> (<code>8 * 16 = 128; 129 - 128 = 1</code>) → Hex pair: <code>81</code>
        </li>
      </ol>
      <p>Result: <code>rgb(16, 185, 129)</code> becomes <code>#10B981</code>!</p>

      <h2>Shorthand HEX: The 3-Digit Trick</h2>
      <p>In CSS, whenever both digits in a channel pair are identical, the code can be shortened to 3 characters: <code>#RGB</code>.</p>
      <p>Crucially, <code>#123</code> does NOT expand to <code>#102030</code>; it duplicates each digit: <code>#112233</code>. That's why pure white <code>#FFFFFF</code> shortens to <code>#FFF</code>, and solid black <code>#000000</code> shortens to <code>#000</code>.</p>

      <h2>Production JavaScript Converter Functions</h2>
      <pre><code>// Convert HEX to RGB Object
function hexToRgb(hex) {
  // Strip leading hash
  hex = hex.replace(/^#/, '');
  
  // Expand shorthand (e.g. "03F") to full form ("0033FF")
  if (hex.length === 3) {
    hex = hex.split('').map(char => char + char).join('');
  }
  
  const num = parseInt(hex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

// Convert RGB to HEX String
function rgbToHex(r, g, b) {
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n)))
    .toString(16)
    .padStart(2, '0');
    
  return '#' + toHex(r) + toHex(g) + toHex(b);
}</code></pre>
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
    "headline": "${article.title.replace(/"/g, '\\"')}",
    "description": "${article.metaDesc.replace(/"/g, '\\"')}",
    "author": {
      "@type": "Organization",
      "name": "Chroma Palette",
      "url": "https://www.chromapalette.com/"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Chroma Palette",
      "url": "https://www.chromapalette.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.chromapalette.com/assets/img/og-default.png"
      }
    },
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
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.chromapalette.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://www.chromapalette.com/blog/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "${article.title.replace(/"/g, '\\"')}",
        "item": "https://www.chromapalette.com/blog/${article.slug}/"
      }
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
          <span>Published October 16, 2026</span> · <span>${article.readTime}</span>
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
      <small>© <span id="year"></span> Chroma Palette. All colors are processed locally in your browser.</small>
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

function buildIndexHtml() {
  const cardsHtml = articles.map(art => `
    <a href="/blog/${art.slug}/" class="blog-card">
      <span class="blog-card__category">${art.category}</span>
      <h2 class="blog-card__title">${art.title}</h2>
      <p class="blog-card__desc">${art.metaDesc}</p>
      <div class="blog-card__meta">
        <span>${art.readTime}</span>
        <span class="blog-card__meta-link">
          Read article <span class="material-symbols-outlined" style="font-size:18px;">arrow_forward</span>
        </span>
      </div>
    </a>
  `).join('\n');

  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chroma Palette Blog — Guides on Color Theory, Accessibility & CSS</title>
  <meta name="description" content="In-depth articles and tutorials on color theory, WCAG accessibility standards, CSS gradient techniques, and color conversion for UI designers and developers.">
  <link rel="canonical" href="https://www.chromapalette.com/blog/">
  <meta property="og:title" content="Chroma Palette Blog — Guides on Color Theory, Accessibility & CSS">
  <meta property="og:description" content="In-depth articles and tutorials on color theory, WCAG accessibility standards, CSS gradient techniques, and color conversion.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.chromapalette.com/blog/">
  <meta property="og:site_name" content="Chroma Palette">
  <meta property="og:image" content="https://www.chromapalette.com/assets/img/og-default.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="https://www.chromapalette.com/assets/img/og-default.png">
  <link rel="apple-touch-icon" href="../assets/img/apple-touch-icon.png">
  <meta name="theme-color" content="#2a9d8f" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#1d2a3a" media="(prefers-color-scheme: dark)">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/styles.css">
  <link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Chroma Palette Blog",
    "description": "Guides and tutorials on color theory, accessibility, and CSS color manipulation.",
    "url": "https://www.chromapalette.com/blog/"
  }
  </script>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.chromapalette.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://www.chromapalette.com/blog/"
      }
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
        <a href="/blog/" aria-current="page">Blog</a>
      </nav>
    </div>
  </header>

  <main id="main" class="blog-index">
    <header class="blog-index__header">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a> › <span>Blog</span>
      </nav>
      <h1>Chroma Palette Blog</h1>
      <p>Practical guides, color science breakdowns, and accessibility tutorials designed for front-end developers and UI/UX designers.</p>
    </header>

    <section class="blog-grid" aria-label="Blog Articles">
      ${cardsHtml}
    </section>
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
      <small>© <span id="year"></span> Chroma Palette. All colors are processed locally in your browser.</small>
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

// Generate all files
if (!fs.existsSync(BLOG_DIR)) {
  fs.mkdirSync(BLOG_DIR, { recursive: true });
}

// Write Index
fs.writeFileSync(path.join(BLOG_DIR, 'index.html'), buildIndexHtml(), 'utf-8');
console.log('Created blog/index.html');

// Write Articles
articles.forEach(art => {
  const artDir = path.join(BLOG_DIR, art.slug);
  if (!fs.existsSync(artDir)) {
    fs.mkdirSync(artDir, { recursive: true });
  }
  fs.writeFileSync(path.join(artDir, 'index.html'), buildArticleHtml(art), 'utf-8');
  console.log(`Created blog/${art.slug}/index.html`);
});

console.log('All 8 articles and blog index generated successfully!');
