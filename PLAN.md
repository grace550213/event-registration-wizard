# Event Registration Wizard — Development Plan & Journal

## 1. Development Workflow & Core Principles

My development strategy relied on a continuous loop of **AI-assisted scaffolding, manual review, and strict refinement** across each wizard step. From the very beginning, I explicitly guided the AI to adhere to the following project constraints:

* **State Management:** Implement a single, centralized Vue 3 Composable (`useRegistration.ts`) to maintain cross-step state and handle data preservation between backward/forward navigations.
* **Reactive Architecture:** Heavily favor `computed` derived properties over manual `watch` listeners to ensure single-source-of-truth cost calculations and event tracking.
* **Styling Tokens:** Rely strictly on our pre-configured UnoCSS semantic variables (e.g., `text-neutral-main`, `bg-surface-10`) rather than hardcoding hex values.

After the AI built the initial scaffolding for each page, I performed thorough code reviews and manual structural updates. Once all steps were integrated, I conducted end-to-end user-flow testing to identify optimization opportunities, refining responsive behaviors (RWD), smoothing interactive UX, and further decomposing huge templates into logical sub-components.


## 2. AI Collaboration & Prompt Engineering

Throughout this assignment, I treated **Claude** and **GitHub Copilot** as peer-programming speed-boosters, using them for initial layout generation and code optimization.

### Interactive Feedback Loop

* **Initial Layouts:** I provided the AI with the Figma link to analyze component structures. If the generated UI drifted too far from the design, I fed screenshots into Claude to recalibrate its visual context.
* **Manual Fidelity Polish:** While the AI laid down the foundation, all final micro-adjustments—such as padding sizes, typography weights, and specific theme color bindings—were manually refined by me to ensure high fidelity.
* **Iterative Refinement:** When new UX optimization ideas emerged during testing, I communicated them back to the AI to co-implement iterative code refactors.

### Where AI Fell Short & How I Corrected It

* **Rigid Layout Assumptions:** When drafting responsive behaviors, the AI blindly applied a hardcoded `min-width` to the ticket cards. While this looked fine on tablets, it completely broke layout scaling on mobile viewports. I discarded this approach and manually overrode the grid containers to use flexible max-width rules and media-query overrides.
* **Lack of Design Context Awareness:** The AI occasionally hallucinated styling states (such as completely filling the VIP card background with solid green). I reviewed the exact layers in Figma, stripped out the incorrect styles, and rewrote the dynamic classes using proper UnoCSS layout utilities.


## 3. UI/UX Ambiguities & Team Discussion Notes

During the implementation, I discovered several inconsistencies and UX edge cases within the provided design specifications. In a production team setting, I would surface these directly to Product Managers and UI/UX Designers for alignment. For this assignment, I made independent, logical decisions to move forward:

* **Currency Formatting Consistency:** The final Order Summary displays prices in the American style (`$XX.XX` with decimals). However, Step 1 displays whole numbers (`$599`, `$299`). For better interface consistency, I believe the currency rendering pattern should be standardized across all steps.
* **Session Tag Color Confusion:** In Step 2 (Select Sessions), the color mapping for technical tags contains visual bugs. The "Frontend" tag appears as salmon-orange in one card but yellow in another. Furthermore, the "DevOps" tag shares the exact same styling as the orange "Frontend" tag. I independently adjusted these to ensure meaningful categorization.
* **Missing Required Field Indicators (\*):** While unified validation strictly happens at Step 4 upon final submission, Step 1 lacks standard visual cues (the red asterisk `*`) for baseline mandatory fields like Full Name, Email, and Phone. Currently, only the conditional `Shipping Address` gets an asterisk when merchandise is selected. To give users clear psychological expectations and prevent unexpected friction at the final step, I recommend displaying permanent `*` indicators on all inherently required fields right from the beginning.


## 4. What I Would Improve Given More Time

1.  **Step-Switching Component Transitions:** Integrate Vue 3's native `<Transition>` wrapper around the conditional `v-if` container in `IndexPage.vue`. This would inject smooth fading or sliding transitions when switching between step components, significantly enhancing the micro-interaction feel of the wizard.
2.  **Enhanced Form Guidance & Error Alerts:** Upgrade the validation feedback loop by creating highly visible inline toast alerts or scrolling indicators that guide users exactly to missing inputs, preventing form submission friction.