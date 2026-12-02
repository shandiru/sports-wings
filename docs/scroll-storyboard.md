# Sports Wings scroll storyboard

The page uses native document flow. The 3D canvas is mounted once, stays fixed behind the content, and renders only while the hero, statement, or bat feature is near the viewport. Reduced-motion and low-capability devices keep the CSS poster without loading Three.js.

| Scene | Scroll range | Camera and object | Text and image | Transition |
| --- | --- | --- | --- | --- |
| 01 - The crease | Hero entry to hero exit | Textured ball turns slowly and follows restrained pointer movement. | Headline, lede and actions reveal on entry. Source photography uses the same grayscale treatment. | Hero image scales subtly while scrolling. |
| 02 - The statement | Statement section, pinned on wide fine-pointer screens | Ball grows during the statement; phone and reduced-motion layouts stay in document flow. | One heading and one copy instance remain in the DOM. | GSAP context and ScrollTrigger pin revert on route cleanup. |
| 03 - The shelf | Category grid | Canvas pauses outside its active sections. | Seven category links reflow from a four-column desktop grid to two columns on mobile. | Gold tint and dark overlay keep text readable over source photography. |
| 04 - Cricket shelf | Horizontal rail | Canvas remains paused. | Four category cards use native scroll snap, arrow buttons, keyboard arrows, vertical-wheel conversion and mouse drag. Touch swipe and trackpad scrolling remain native. A progress rule tracks position. | Arrow state tracks the rail edges. |
| 05 - Bat fit | Bat feature section | The same canvas changes from ball to a procedural bat with textured blade and wrapped grip. | Willow grade, weight, pick-up and handle guidance appears in the existing guide. | Object settles as the page moves to the team-kit chapter. |
| 06 - Team kits | Enquiry panel | Canvas pauses. | The panel explains custom team-kit enquiries without adding unsupported prices or order terms. | CTA leads to the existing team-kit route. |
| 07 - Store | Final chapter | Canvas pauses outside its active sections. | Colombo location and the existing map search close the page. | Mobile quick links offer shopping and directions. |

Entrance and parallax effects are limited to no-preference motion. Native scrolling remains available; the wide-screen statement pin is released on cleanup. The original route structure, catalogue and verified location detail are retained.
