import React from 'react';
import { useScroll } from 'framer-motion';
import { GradientLine, GradientDivider, GradientBorder, GradientUnderline } from './components/ui';
import { useImageColors } from './hooks/useImageColors';

function App() {
  const { scrollYProgress } = useScroll();

  const placeholderSrc = 'https://picsum.photos/400/600?random=42';
  const { gradient: imageGradient } = useImageColors(placeholderSrc);

  return (
    <div className="demo-page">
      {/* ── Global scroll progress track ── */}
      <GradientLine
        gradient="linear-gradient(to bottom, #ff6b6b, #feca57, #48dbfb, #ff9ff3)"
        thickness="3px"
        length="100vh"
        origin="top"
        animation="scroll"
        scrollProgress={scrollYProgress}
        className="demo-scroll-track"
      />

      {/* ── Hero ── */}
      <header className="demo-hero">
        <h1>Gradient Components</h1>
        <p>
          A flexible React library for dynamic, animated, and
          glow-enabled gradient lines, dividers, borders, and underlines.
        </p>
      </header>

      <div className="demo-content">

        {/* ════════════════════════════════════════════
            SECTION 1: GradientLine Core
            ════════════════════════════════════════════ */}
        <section className="demo-section">
          <div className="demo-section-header">
            <h2>GradientLine</h2>
            <p>The core primitive. A single gradient line that supports vertical/horizontal orientation, multiple animation modes, tapering, segmentation, and glow effects.</p>
          </div>

          {/* 1a: Entrance */}
          <div className="demo-example">
            <div className="demo-example-label">Entrance Animation</div>
            <div className="demo-box demo-box-sm">
              <GradientLine
                gradient="linear-gradient(to right, transparent, #4facfe 30%, #00f2fe 70%, transparent)"
                orientation="horizontal"
                thickness="3px"
                length="85%"
                origin="left"
                animation="entrance"
              />
            </div>
            <div className="demo-code">{`<GradientLine
  gradient="linear-gradient(to right, transparent, #4facfe 30%, #00f2fe 70%, transparent)"
  orientation="horizontal"
  thickness="3px"
  length="85%"
  origin="left"
  animation="entrance"
/>`}</div>
          </div>

          {/* 1b: Vertical with glow */}
          <div className="demo-example">
            <div className="demo-example-label">Vertical + Glow</div>
            <div className="demo-box demo-box-lg">
              <GradientLine
                gradient="linear-gradient(to bottom, #a18cd1, #fbc2eb)"
                orientation="vertical"
                thickness="4px"
                length="80%"
                origin="top"
                animation="entrance"
                glow={true}
              />
            </div>
            <div className="demo-code">{`<GradientLine
  gradient="linear-gradient(to bottom, #a18cd1, #fbc2eb)"
  thickness="4px"
  length="80%"
  animation="entrance"
  glow={true}
/>`}</div>
          </div>

          {/* 1c: Taper variants */}
          <div className="demo-example">
            <div className="demo-example-label">Taper Variants</div>
            <div className="demo-grid">
              <div>
                <div className="demo-example-label" style={{marginBottom: '0.5rem'}}>taper="start"</div>
                <div className="demo-box demo-box-md">
                  <GradientLine
                    gradient="linear-gradient(to bottom, #43e97b, #38f9d7)"
                    thickness="4px"
                    length="90%"
                    taper="start"
                    animation="entrance"
                  />
                </div>
              </div>
              <div>
                <div className="demo-example-label" style={{marginBottom: '0.5rem'}}>taper="both"</div>
                <div className="demo-box demo-box-md">
                  <GradientLine
                    gradient="linear-gradient(to bottom, #fa709a, #fee140)"
                    thickness="4px"
                    length="90%"
                    taper="both"
                    animation="entrance"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 1d: Flow animation */}
          <div className="demo-example">
            <div className="demo-example-label">Flow Animation</div>
            <div className="demo-grid">
              <div className="demo-box demo-box-md">
                <GradientLine
                  gradient="linear-gradient(to bottom, #667eea, #764ba2, #f093fb, #667eea)"
                  thickness="4px"
                  length="100%"
                  flowSpeed={2}
                  taper="both"
                />
              </div>
              <div className="demo-box demo-box-md">
                <GradientLine
                  gradient="linear-gradient(to right, #ff9a9e, #fecfef, #a18cd1, #ff9a9e)"
                  orientation="horizontal"
                  thickness="3px"
                  length="100%"
                  flowSpeed={3}
                  taper="both"
                />
              </div>
            </div>
            <div className="demo-code">{`<GradientLine
  gradient="linear-gradient(to bottom, #667eea, #764ba2, #f093fb, #667eea)"
  thickness="4px"
  length="100%"
  flowSpeed={2}   /* seconds per cycle */
  taper="both"
/>`}</div>
          </div>

          {/* 1e: Breathe animation */}
          <div className="demo-example">
            <div className="demo-example-label">Breathe Animation</div>
            <div className="demo-box demo-box-md">
              <GradientLine
                gradient="linear-gradient(to right, #4facfe 0%, #00f2fe 100%)"
                orientation="horizontal"
                thickness="2px"
                length="70%"
                animation="breathe"
              />
            </div>
          </div>

          {/* 1f: Draw animation */}
          <div className="demo-example">
            <div className="demo-example-label">Draw Animation (SVG)</div>
            <div className="demo-box demo-box-sm">
              <GradientLine
                orientation="horizontal"
                thickness="2px"
                length="80%"
                animation="draw"
              />
            </div>
            <div className="demo-code">{`<GradientLine
  orientation="horizontal"
  thickness="2px"
  length="80%"
  animation="draw"
/>`}</div>
          </div>

          {/* 1g: Segments */}
          <div className="demo-example">
            <div className="demo-example-label">Segmented Lines</div>
            <div className="demo-grid">
              <div className="demo-box demo-box-md">
                <GradientLine
                  gradient="linear-gradient(to bottom, #4facfe, #00f2fe)"
                  thickness="3px"
                  length="90%"
                  segments={6}
                  animation="entrance"
                />
              </div>
              <div className="demo-box demo-box-md">
                <GradientLine
                  gradient="linear-gradient(to right, #f093fb, #f5576c)"
                  orientation="horizontal"
                  thickness="3px"
                  length="90%"
                  segments={8}
                  animation="entrance"
                />
              </div>
            </div>
            <div className="demo-code">{`<GradientLine
  gradient="linear-gradient(to bottom, #4facfe, #00f2fe)"
  thickness="3px"
  length="90%"
  segments={6}
  animation="entrance"
/>`}</div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            SECTION 2: useImageColors
            ════════════════════════════════════════════ */}
        <section className="demo-section">
          <div className="demo-section-header">
            <h2>useImageColors</h2>
            <p>A hook that extracts dominant colors from any image and generates a CSS gradient. Includes internal caching for performance.</p>
          </div>

          <div className="demo-example">
            <div className="demo-example-label">Dynamic Image Extraction + Glow</div>
            <div className="demo-image-area">
              <div className="demo-image-wrapper">
                <GradientLine
                  gradient={imageGradient}
                  thickness="5px"
                  length="150px"
                  origin="bottom center"
                  glow={true}
                  animation="entrance"
                  delay={0.5}
                  className="demo-connector"
                />
                <img
                  src={placeholderSrc}
                  alt="Placeholder for color extraction"
                  className="demo-image"
                  crossOrigin="anonymous"
                />
              </div>
            </div>
            <div className="demo-code">{`const { gradient } = useImageColors('/path/to/image.jpg');

<GradientLine
  gradient={gradient}
  thickness="5px"
  length="150px"
  origin="bottom center"
  glow={true}
  animation="entrance"
/>`}</div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            SECTION 3: GradientDivider
            ════════════════════════════════════════════ */}
        <section className="demo-section">
          <div className="demo-section-header">
            <h2>GradientDivider</h2>
            <p>A full-width section separator. Supports optional centered labels, tapering, and glow.</p>
          </div>

          <div className="demo-example">
            <div className="demo-example-label">Simple Divider</div>
            <div style={{padding: '2rem 0'}}>
              <GradientDivider
                gradient="linear-gradient(to right, #4facfe, #00f2fe)"
              />
            </div>
          </div>

          <div className="demo-example">
            <div className="demo-example-label">Divider with Label</div>
            <div style={{padding: '2rem 0'}}>
              <GradientDivider
                gradient="linear-gradient(to right, #f093fb, #f5576c)"
                label="Section Break"
                glow={true}
              />
            </div>
            <div className="demo-code">{`<GradientDivider
  gradient="linear-gradient(to right, #f093fb, #f5576c)"
  label="Section Break"
  glow={true}
/>`}</div>
          </div>

          <div className="demo-example">
            <div className="demo-example-label">Multiple Divider Styles</div>
            <div style={{display: 'flex', flexDirection: 'column', gap: '2rem', padding: '1rem 0'}}>
              <GradientDivider gradient="linear-gradient(to right, transparent, #43e97b, transparent)" />
              <GradientDivider gradient="linear-gradient(to right, #667eea, #764ba2)" label="Chapter 2" />
              <GradientDivider gradient="linear-gradient(to right, transparent, #fa709a, #fee140, transparent)" thickness="1px" />
            </div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            SECTION 4: GradientBorder
            ════════════════════════════════════════════ */}
        <section className="demo-section">
          <div className="demo-section-header">
            <h2>GradientBorder</h2>
            <p>Wraps any element with a gradient border. Supports animated gradient rotation and outer glow.</p>
          </div>

          <div className="demo-example">
            <div className="demo-example-label">Static Border</div>
            <GradientBorder
              gradient="linear-gradient(135deg, #4facfe, #00f2fe)"
              thickness="2px"
              radius="12px"
            >
              <div className="demo-border-content">
                <h3>Static Gradient Border</h3>
                <p>A clean, fixed gradient wrapping the element.</p>
              </div>
            </GradientBorder>
          </div>

          <div className="demo-example" style={{marginTop: '2rem'}}>
            <div className="demo-example-label">Animated + Glow</div>
            <GradientBorder
              gradient="linear-gradient(135deg, #4facfe, #00f2fe, #43e97b, #fa709a, #4facfe)"
              thickness="2px"
              radius="12px"
              animate={true}
              speed={4}
              glow={true}
            >
              <div className="demo-border-content">
                <h3>Animated Border</h3>
                <p>The gradient rotates continuously with a soft outer glow.</p>
              </div>
            </GradientBorder>
            <div className="demo-code">{`<GradientBorder
  gradient="linear-gradient(135deg, #4facfe, #00f2fe, #43e97b, #fa709a, #4facfe)"
  thickness="2px"
  radius="12px"
  animate={true}
  speed={4}
  glow={true}
>
  <div>Your content here</div>
</GradientBorder>`}</div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            SECTION 5: GradientUnderline
            ════════════════════════════════════════════ */}
        <section className="demo-section">
          <div className="demo-section-header">
            <h2>GradientUnderline</h2>
            <p>An inline text primitive with an animated gradient underline. Supports always-on and hover-triggered modes.</p>
          </div>

          <div className="demo-example">
            <div className="demo-example-label">Always Visible</div>
            <p style={{fontSize: '1.5rem', fontWeight: 300}}>
              This text has a{' '}
              <GradientUnderline gradient="linear-gradient(to right, #4facfe, #00f2fe)">
                gradient underline
              </GradientUnderline>
              {' '}that is always visible.
            </p>
          </div>

          <div className="demo-example">
            <div className="demo-example-label">Hover Triggered</div>
            <p style={{fontSize: '1.5rem', fontWeight: 300}}>
              Hover over{' '}
              <GradientUnderline
                gradient="linear-gradient(to right, #f093fb, #f5576c)"
                trigger="hover"
              >
                this text
              </GradientUnderline>
              {' '}to reveal the underline.
            </p>
          </div>

          <div className="demo-example">
            <div className="demo-example-label">With Glow</div>
            <p style={{fontSize: '1.5rem', fontWeight: 300}}>
              <GradientUnderline
                gradient="linear-gradient(to right, #43e97b, #38f9d7)"
                thickness="3px"
                glow={true}
              >
                Glowing underline effect
              </GradientUnderline>
            </p>
            <div className="demo-code">{`<GradientUnderline
  gradient="linear-gradient(to right, #43e97b, #38f9d7)"
  thickness="3px"
  glow={true}
>
  Glowing underline effect
</GradientUnderline>`}</div>
          </div>
        </section>


        {/* ════════════════════════════════════════════
            SECTION 6: Props Reference
            ════════════════════════════════════════════ */}
        <section className="demo-section">
          <div className="demo-section-header">
            <h2>Props Reference</h2>
            <p>Complete API for the GradientLine component.</p>
          </div>

          <table className="demo-props-table">
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>gradient</td><td>string</td><td>—</td><td>CSS background gradient</td></tr>
              <tr><td>orientation</td><td>string</td><td>'vertical'</td><td>'vertical' or 'horizontal'</td></tr>
              <tr><td>thickness</td><td>string</td><td>'4px'</td><td>Minor-axis dimension</td></tr>
              <tr><td>length</td><td>string</td><td>'100%'</td><td>Major-axis dimension</td></tr>
              <tr><td>origin</td><td>string</td><td>'top'</td><td>CSS transform-origin</td></tr>
              <tr><td>animation</td><td>string</td><td>'none'</td><td>'none' | 'entrance' | 'scroll' | 'flow' | 'breathe' | 'draw'</td></tr>
              <tr><td>scrollProgress</td><td>MotionValue</td><td>null</td><td>External scroll progress value</td></tr>
              <tr><td>glow</td><td>boolean</td><td>false</td><td>Neon pulse glow</td></tr>
              <tr><td>taper</td><td>string</td><td>null</td><td>'start' | 'end' | 'both'</td></tr>
              <tr><td>segments</td><td>number</td><td>0</td><td>Number of dashed segments</td></tr>
              <tr><td>flowSpeed</td><td>number</td><td>0</td><td>Seconds per flow cycle</td></tr>
              <tr><td>delay</td><td>number</td><td>0</td><td>Animation delay in seconds</td></tr>
            </tbody>
          </table>
        </section>

      </div>
    </div>
  );
}

export default App;
