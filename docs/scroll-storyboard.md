# Sports Wings scroll storyboard

The home page keeps one set of content in native document flow. A viewport-sized, pointer-transparent Three.js layer sits behind it and only renders while the hero, statement, or bat-fit section crosses the viewport center. The first paint uses a CSS poster; reduced-motion, low-capability devices, and WebGL failures retain that fallback.

| Chapter | Scroll behavior | Scene and content | Exit |
| --- | --- | --- | --- |
| 01 · The crease | Hero stays in normal flow. Headline, lede, and actions enter once; photo has restrained parallax. | Procedural leather cricket ball with curved seam and raised stitches. It rises slightly through the hero and follows a small pointer drift. | Scene fades after the viewport center leaves the hero. |
| 02 · The statement | On wide fine-pointer screens the statement pins briefly; elsewhere it stays in normal flow. | One statement heading transitions from gold to yellow on black. The ball moves right and grows gently through the chapter. | ScrollTrigger pin and scoped animation context revert on route cleanup. |
| 03 · Find your game | Seven category cards reveal in the existing grid. Four columns on desktop, two on tablet, and two on mobile with the team-kit tile returning to one cell on small screens. | Source photography receives a grayscale and gold treatment; links remain readable above the scene layer. | Native page scroll continues. |
| 04 · Cricket shelf | Wide desktop uses a pinned horizontal rail driven by vertical scroll. Narrow layouts keep native horizontal scroll and snap. | Four real category links support arrows, keyboard arrows, vertical-wheel conversion, mouse drag, touch swipe, and a progress rule. | Pin and velocity skew are removed with the GSAP context. |
| 05 · Bat fit | Normal document flow. | The scene swaps to a procedural willow bat with grain, blade spine, and wrapped grip; existing bat guidance appears alongside it. | Scene fades when the viewport center leaves the feature. |
| 06 · Team kits | Normal document flow. | Existing custom-order information links to the team-kit enquiry route. No prices or unsupported order terms are introduced. | Continue to store details. |
| 07 · Store | Final chapter and footer remain in normal flow. | Colombo location and the existing map search close the page. Mobile quick links provide shopping and directions. | End of home page. |

All scene changes derive from section position, and resize handling keeps the camera aspect matched to the viewport. Canvas dimensions follow the viewport rather than an individual section. Animation contexts, listeners, renderer resources, and ScrollTrigger pins are cleaned up on unmount. Reduced-motion users skip the animated scene and scroll effects.
