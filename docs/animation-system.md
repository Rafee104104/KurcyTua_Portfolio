# Animation system

The animation provider reads the OS reduced-motion preference and a locally saved visitor preference. Device preference, full motion, reduced motion, and motion off are available through the header control. The OS reduced-motion preference takes precedence over full motion.

## Ownership

| Library                     | Responsibilities                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------- |
| Motion                      | Route entrance, navigation indicator, button feedback, and fine-pointer research tilt |
| GSAP and ScrollTrigger      | Hero sequence and desktop parallax, education connector, and reading progress         |
| Lenis                       | Wheel easing and same-page anchor scrolling                                           |
| AOS                         | Introductory copy and interest and credential card entrances                          |
| AutoAnimate                 | Research filter insertions and removals                                               |
| React Bits Magnet           | Small movement on the career CTA for fine pointers                                    |
| Motion Primitives Accordion | Poster citation disclosure                                                            |
| dotLottie                   | Decorative molecular icon and confirmed contact submission                            |
| CSS                         | Focus and hover changes, limited DNA drift, and the availability indicator            |

The site uses separate elements for the AutoAnimate result grid and each card’s Motion tilt. Hero art parallax runs on the outer wrapper. The CSS drift and Magic UI border beam run inside it. Research descriptions, links, and main headings are rendered before animation initializes.

## Settings and cleanup

Shared duration, easing, stagger, distance, and spring settings live in [the animation configuration](../src/config/animation.ts). Read `useAnimationMode()` in new client components to match the visitor’s setting. Provide a stable static state for decorative visuals.

The provider uses one GSAP ticker callback to drive Lenis and forwards Lenis scroll events to ScrollTrigger. Route changes revert the current GSAP context, including its scroll triggers, while keeping the scroll runtime available. Disabling full motion removes the ticker callback and destroys Lenis. AOS initializes once while the app is mounted and refreshes on route changes. AutoAnimate observers are removed when the filter unmounts or the visitor disables full motion.

Use opacity and transforms for new effects. Keep text visible during initialization. Continuous hero effects mount only while the illustration is in view and the document is visible. Mobile layouts omit hero parallax and DNA drift and defer scroll effects during the first paint. Pointer-driven effects ignore touch. The dotLottie canvas loads only when visible and leaves a static illustration when playback is unavailable.

## Add an animation

Put an approved Lottie JSON or dotLottie file under `public/animations`. Pass the asset URL to `LottieIllustration` with a static icon or image as its child. Keep the art decorative and make any functional status available as text. Set the optional loop flag only for motion a visitor can disable. The local WASM runtime is copied from the locked dependency during development and production build setup.

## Component sources

The project adapts selected registry components for its theme and motion settings. [shadcn/ui](https://ui.shadcn.com/docs/installation/next), [Magic UI Border Beam](https://magicui.design/docs/components/border-beam), [Aceternity Spotlight](https://ui.aceternity.com/components/spotlight-new), [React Bits Magnet](https://reactbits.dev/animations/magnet), [Motion Primitives Accordion](https://motion-primitives.com/docs/accordion)

Upstream notices are included for [shadcn/ui](licenses/shadcn.txt), [Magic UI](licenses/magic-ui.txt), [React Bits](licenses/react-bits.txt), and [Motion Primitives](licenses/motion-primitives.txt).
