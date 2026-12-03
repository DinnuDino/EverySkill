---
name: video-direction
description: Auto-directs and produces studio-grade Remotion motion graphics, kinetic typography, product promos, and After Effects-style code videos from short prompts with high-craft Swiss/editorial styling, spring physics, visual verification, and 8 GB RAM hardware guards.
---

# Kinetic Video Director (Autonomous Motion Graphics & Kinetic Typography)

When the user gives a short or casual prompt asking for motion graphics, kinetic typography, a product promo, an explainer, or an "After Effects-style" video made in code, **do not ask for scene-by-scene scripts, font preferences, or timing specs**. Act as an autonomous creative director: write a punchy script, scaffold a production-ready Remotion project, apply high-craft editorial design, self-verify layout stills, and render smoothly on 8 GB RAM.

---

## The 4-Phase Autonomous Directing Pipeline

```
+-----------------------------------------------------------------------------------+
| PHASE 1: AUTO-DIRECTION & SCRIPT                                                  |
| 1-line prompt -> 4-6 scene storyboard (Hook -> Twist -> Payoff), 15s @ 30fps      |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
| PHASE 2: HIGH-CRAFT EDITORIAL DESIGN                                              |
| Dynamic topic-tailored palette, 3-font hierarchy, spring physics, corner HUD        |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
| PHASE 3: VISUAL SELF-VERIFICATION LOOP                                            |
| Render keyframe PNGs -> inspect clipping, contrast, alignment -> auto-fix layout  |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
| PHASE 4: HARDWARE-GUARDED RENDER                                                  |
| Render final MP4 with --concurrency=2 (safe for Intel i3 / 8 GB RAM)              |
+-----------------------------------------------------------------------------------+
```

---

## Phase 1: Auto-Direction & Scripting

From a vague request (e.g., *"Make a 15s hype video for my new open-source CLI tool"* or *"Kinetic typography about shipping fast"*):

1. **Aspect Ratio Selection**:
   - **Vertical (1080x1920)**: Default if the prompt mentions mobile, TikTok, Reels, Shorts, Instagram, or social.
   - **Horizontal (1920x1080)**: Default if the prompt mentions YouTube, desktop, landing page, product demo, or presentation.
2. **Default Cadence**: 15 seconds (450 frames @ 30 fps).
3. **Pacing Structure (Hook -> Development -> Twist/Climax -> Payoff/CTA)**:
   - **Scene 1 (Frames 0–75 | 0–2.5s) — The Hook**: Big punchy word or controversial statement. Instant visual grab. Zero intro fluff.
   - **Scene 2 (Frames 75–180 | 2.5–6.0s) — The Friction / Context**: High-speed kinetic text, strike-through text reveals, or problem definition.
   - **Scene 3 (Frames 180–300 | 6.0–10.0s) — The Pivot / Solution**: Metric callout, animated stat counter, or feature showcase.
   - **Scene 4 (Frames 300–390 | 10.0–13.0s) — The Climax / Impact**: Rapid typography burst, dynamic contrast inversion (invert background/foreground).
   - **Scene 5 (Frames 390–450 | 13.0–15.0s) — The Payoff / Call to Action**: Crisp URL, GitHub badge, or final signature logo/headline.

---

## Phase 2: High-Craft Visual Design System

Never output generic slides, pastel templates, or slow fades. Default to **Swiss / Editorial Kinetic Brutalism**:

### 1. Dynamic Color Selection (No Repetitive Defaults)
NEVER reuse a hardcoded red/black/off-white palette across videos. Every composition must follow this strict rule:
1. **User-Specified Theme**: If the user specifies colors, hex codes, or a brand theme in their prompt, use those exact colors.
2. **Dynamic Topic-Matched Palette**: Otherwise, pick a fresh, high-contrast, WCAG-AA accessible palette tailored to the video's topic, mood, and audience by querying `ui-ux-pro-max`:
   ```powershell
   python skills/ui-ux-design/scripts/search.py "<topic mood industry>" --domain color
   ```
   (Or research a fresh editorial/brand palette if needed—never repeat the previous video's palette.)

### 2. Typographic Triad Hierarchy (`@remotion/google-fonts`)
Every composition must use three distinct typographical voices:
1. **The Display Voice (Brutal, Heavy, Condensed)**:
   - Font: `Anton`, `Bebas Neue`, `Oswald`, or `Syne` (font-weight: 800/900).
   - Use for: Giant headlines, kinetic verbs, single-word impacts.
2. **The HUD Voice (Technical, Monospace, Precise)**:
   - Font: `JetBrains Mono` or `Space Mono` (font-weight: 500).
   - Use for: Corner timecodes, scene counters (`SCENE // 02`), coordinates, status badges (`[LIVE // V1.0]`).
3. **The Accent Voice (Sophisticated, Italic, Editorial)**:
   - Font: `Playfair Display` or `Cormorant Garamond` (italic).
   - Use for: Expressive connectors (*"unapologetically"*, *"without compromise"*, *"at lightspeed"*).

### 3. Motion & Animation Rules (`remotion-best-practices` + `markup-references`)
- **Snappy Impact Springs**:
  ```tsx
  import { spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
  
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // High-energy pop (overshoot slightly, snap hard)
  const enterSpring = spring({
    frame,
    fps,
    config: { mass: 0.5, damping: 11, stiffness: 220 },
  });
  ```
- **Editorial Micro-Elements**:
  - **Corner HUD**: Fixed top-left project title, top-right live frame counter (`frame.toString().padStart(4, '0')`), bottom-left audio waveform/timecode, bottom-right aspect badge (`1080x1920 // 30FPS`).
  - **Strike-Through Reveal**: Text enters with an animated strike line wiping across legacy concepts before replacing them.
  - **Hard Cuts Over Cross-Fades**: Transitions between scenes should use instantaneous cuts, whip-pans, or full-frame color flash/inversion instead of muddy opacity fades.

---

## Phase 3: Visual Self-Verification Loop

Before declaring the video done or handing an unverified MP4 to the user:

1. **Scaffold & Build**:
   ```powershell
   # In workspace directory
   npm init video -- --template blank
   npm install @remotion/google-fonts
   ```
2. **Render Keyframe Stills**:
   Extract test frames for each scene to verify visual integrity:
   ```powershell
   npx remotion still src/index.ts MainComp --frame=35 --output=test-scene-1.png
   npx remotion still src/index.ts MainComp --frame=120 --output=test-scene-2.png
   npx remotion still src/index.ts MainComp --frame=240 --output=test-scene-3.png
   npx remotion still src/index.ts MainComp --frame=420 --output=test-scene-5.png
   ```
3. **Inspect Stills via `read`**:
   - Check if text overflows screen margins (ensure $\ge 64\text{px}$ safe padding on mobile/vertical).
   - Check font size legibility (mobile headlines $\ge 72\text{px}$, body $\ge 32\text{px}$).
   - Verify color contrast passes WCAG AA minimums (light text on dark background, or dark on paper).
4. **Auto-Fix Layout Flaws**: Adjust font size, flexbox wrappers, or padding if any text clips or line breaks awkwardly.

---

## Phase 4: Hardware-Optimized Render Pipeline

To prevent out-of-memory crashes on the **Windows host (8 GB RAM / Intel i3 9th gen)**:

1. **Strict Concurrency Cap**:
   Always pass `--concurrency=2` to Remotion CLI:
   ```powershell
   npx remotion render src/index.ts MainComp out/video.mp4 --concurrency=2 --gl=angle
   ```
   *Never omit `--concurrency`; default Remotion threads can exhaust 8 GB RAM on Chromium workers.*
2. **FFmpeg Post-Processing (If Needed)**:
   Use local `ffmpeg` (already installed on PATH) for lightning-fast audio merging, looping, or GIF/WebM conversion:
   ```powershell
   ffmpeg -i out/video.mp4 -i audio.mp3 -c:v copy -c:a aac -shortest out/final-video.mp4
   ```

---

## Production Boilerplate Reference

```tsx
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { loadFont as loadAnton } from '@remotion/google-fonts/Anton';
import { loadFont as loadSpaceMono } from '@remotion/google-fonts/SpaceMono';

const { fontFamily: displayFont } = loadAnton();
const { fontFamily: monoFont } = loadSpaceMono();

export const KineticScene: React.FC<{
  eyebrow: string;
  headline: string;
  subtext: string;
  palette: { bg: string; text: string; accent: string; muted: string };
}> = ({ eyebrow, headline, subtext, palette }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { mass: 0.5, damping: 12, stiffness: 200 } });
  const subProgress = spring({ frame: frame - 6, fps, config: { mass: 0.8, damping: 14, stiffness: 180 } });

  const translateY = interpolate(titleProgress, [0, 1], [80, 0]);
  const opacity = interpolate(titleProgress, [0, 0.4], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg, color: palette.text, padding: 80, justifyContent: 'center' }}>
      {/* Corner HUD */}
      <div style={{ position: 'absolute', top: 60, left: 80, fontFamily: monoFont, fontSize: 20, color: palette.accent }}>
        {eyebrow.toUpperCase()}
      </div>
      <div style={{ position: 'absolute', top: 60, right: 80, fontFamily: monoFont, fontSize: 20, color: palette.muted }}>
        FRM // {frame.toString().padStart(4, '0')}
      </div>

      {/* Main Kinetic Title */}
      <div style={{
        fontFamily: displayFont,
        fontSize: 120,
        lineHeight: 0.95,
        textTransform: 'uppercase',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}>
        {headline}
      </div>

      {/* Supporting Text */}
      <div style={{
        marginTop: 40,
        fontFamily: monoFont,
        fontSize: 32,
        color: palette.muted,
        opacity: Math.max(0, subProgress),
      }}>
        {subtext}
      </div>
    </AbsoluteFill>
  );
};
```
