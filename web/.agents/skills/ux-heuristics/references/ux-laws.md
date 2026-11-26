# Laws of UX — Psychological Principles for Interface Design

> **TL;DR:** 20 leyes de UX: Fitts, Hick, Miller (7±2), Jakob, Von Restorff, Zeigarnik, Doherty, Parkinson, Tesler, Peak-End, etc.

These laws are grounded in cognitive psychology and behavioral research. They explain *why* users behave the way they do, giving you the scientific basis for design decisions.

## Table of Contents

1. Law 1: Aesthetic-Usability Effect
2. Law 2: Doherty Threshold
3. Law 3: Fitts's Law
4. Law 4: Goal-Gradient Effect
5. Law 5: Hick's Law
6. Law 6: Jakob's Law
7. Law 7: Law of Common Region
8. Law 8: Law of Proximity
9. Law 9: Law of Similarity
10. Law 10: Law of Uniform Connectedness
11. Law 11: Miller's Law
12. Law 12: Occam's Razor
13. Law 13: Pareto Principle
14. Law 14: Parkinson's Law
15. Law 15: Peak-End Rule
16. Law 16: Postel's Law
17. Law 17: Serial Position Effect
18. Law 18: Tesler's Law
19. Law 19: Von Restorff Effect
20. Law 20: Zeigarnik Effect

---

## Law 1: Aesthetic-Usability Effect

**Statement:** Users often perceive aesthetically pleasing design as more usable, even when it isn't objectively more functional.

**Psychology:** Beautiful interfaces trigger positive emotional responses that increase tolerance for minor usability issues. First impressions form in 50ms and are heavily influenced by visual appeal.

**Design implications:**
- Invest in visual polish — it directly impacts perceived quality
- A polished UI builds trust and encourages exploration
- Aesthetic design cannot replace usability, but it amplifies it
- Users are more forgiving of minor issues in beautiful interfaces

**Apply when:** Every design decision. Visual quality is never optional.

**Caution:** Don't use beauty to mask fundamental usability problems. Aesthetic design supplements good UX — it never replaces it.

---

## Law 2: Doherty Threshold

**Statement:** Productivity soars when a computer and its users interact at a pace (<400ms) that ensures neither has to wait on the other.

**Psychology:** Response times above 400ms break the user's flow state. Above 1 second, users lose the sense of direct manipulation. Above 10 seconds, attention is completely lost.

**Design implications:**
- System responses should feel instantaneous (< 100ms ideal, < 400ms acceptable)
- For operations 400ms-1s: show a subtle indicator (spinner, skeleton)
- For operations 1s-10s: show progress (progress bar, percentage)
- For operations > 10s: show estimated time and allow background processing
- Use optimistic UI patterns — show the expected result immediately while processing in the background
- Skeleton screens are preferable to spinners for content loading

**Apply when:** Every interaction — button clicks, page transitions, data loads, form submissions.

**Measurable threshold:** < 400ms for perceived instantaneous response.

---

## Law 3: Fitts's Law

**Statement:** The time to acquire a target is a function of the distance to and size of the target. Larger, closer targets are faster to reach.

**Psychology:** Motor control accuracy depends on target size and distance. Small, distant targets increase motor effort and error rate.

**Design implications:**
- Primary actions should have large click/tap targets
- Minimum touch target: 44×44px (Apple HIG), 48×48dp (Material Design)
- Minimum desktop click target: 40×36px
- Place related actions close together
- Use full-width buttons on mobile for primary actions
- Corner and edge positions are powerful on desktop (infinite edge targets)
- Destructive actions should be smaller and farther from primary actions (deliberate friction)
- Navigation elements should be at screen edges where possible

**Apply when:** Sizing and positioning buttons, links, icons, form controls, and any interactive element.

**Measurable thresholds:**
- Mobile touch target: ≥ 44×44px
- Desktop click target: ≥ 40×36px
- Spacing between touch targets: ≥ 8px

---

## Law 4: Goal-Gradient Effect

**Statement:** People are more motivated to complete a task as they approach the goal. The closer to completion, the harder they'll work.

**Psychology:** This is rooted in behavioral psychology — effort increases as the perceived distance to the goal decreases.

**Design implications:**
- Show progress indicators in multi-step flows
- Start progress bars with some initial fill (even starting at 10% feels closer to done)
- Break long tasks into visible milestones
- Celebrate sub-goal completion to maintain momentum
- Show "almost done" messages near the end of flows
- Loyalty programs and gamification leverage this effect

**Apply when:** Multi-step forms, onboarding flows, progress tracking, checkout processes, task completion.

---

## Law 5: Hick's Law

**Statement:** The time it takes to make a decision increases with the number and complexity of choices.

**Psychology:** Each additional option requires mental processing. Decision paralysis occurs when too many options are presented simultaneously.

**Design implications:**
- Limit visible options to 5-7 items (combine with Miller's Law)
- Use progressive disclosure — show primary options, reveal advanced ones on demand
- Group related options into categories
- Provide smart defaults to reduce decisions
- Highlight recommended options
- Use search/filter for large sets instead of displaying everything
- Simplify navigation to essential items

**Apply when:** Navigation menus, dropdowns, settings pages, pricing tables, feature selection, any choice point.

**Measurable threshold:** ≤ 7 visible options per group before grouping or progressive disclosure.

**Common violations in design:**
- Navigation with 15+ visible items
- Settings pages with every option visible at once
- Dropdowns with 50+ ungrouped options
- Forms with many fields visible simultaneously

---

## Law 6: Jakob's Law

**Statement:** Users spend most of their time on other sites. They prefer your site to work the same way as all the other sites they already know.

**Psychology:** Mental models are formed through repeated experience. When interfaces break established patterns, users must rebuild their mental model, which causes friction and confusion.

**Design implications:**
- Follow established platform conventions (web, iOS, Android)
- Use standard UI patterns (hamburger menu = navigation, X = close, trash = delete)
- Place common elements where users expect them (logo top-left, search top-right, nav at top or left)
- Standard form patterns (labels above inputs, submit at bottom-right)
- Standard table patterns (sorting, filtering, pagination)
- If you must innovate on patterns, provide a clear migration path and education

**Apply when:** Every layout and interaction decision. Default to convention; deviate only with strong justification.

**Key conventions to follow:**
- Logo links to home
- Primary navigation at top or left sidebar
- Search in top-right area
- User account/profile in top-right corner
- Action buttons at bottom of forms
- Tables sort on header click
- Links are visually distinct from body text

---

## Law 7: Law of Common Region

**Statement:** Elements that share a visual boundary (border, background color, or container) are perceived as belonging to the same group.

**Psychology:** Gestalt principle — the brain uses visual boundaries to create mental groupings automatically.

**Design implications:**
- Use cards, containers, and sections to group related content
- Background color changes can define regions without borders
- Consistent container styling strengthens grouping
- Don't put unrelated items in the same container
- Nested regions create hierarchy (page → section → card → content)

**Apply when:** Organizing content into logical groups, creating dashboard layouts, designing cards, structuring forms into sections.

---

## Law 8: Law of Proximity

**Statement:** Objects that are near each other are perceived as related. Objects far apart are perceived as separate.

**Psychology:** Gestalt principle — spatial closeness is one of the strongest grouping cues the brain processes.

**Design implications:**
- Place related items close together (label near its input, icon near its text)
- Use more space between unrelated groups than within groups
- Spacing creates visual hierarchy without borders or backgrounds
- The ratio matters: within-group spacing should be noticeably smaller than between-group spacing
- Form field labels should be closer to their field than to the previous field

**Apply when:** Every spacing decision. This is one of the most fundamental layout principles.

**Rule of thumb:** Space between related items should be at most half the space between unrelated groups. Example: 8px between label and input, 24px between form fields.

---

## Law 9: Law of Similarity

**Statement:** Elements that share visual characteristics (color, shape, size, texture) are perceived as related or having the same function.

**Psychology:** Gestalt principle — visual similarity signals functional similarity to the brain.

**Design implications:**
- Same type of element should look the same (all primary buttons same style, all links same color)
- Visually distinct elements signal different functions
- Color coding creates instant grouping (all "danger" actions in red)
- Size similarity signals equal importance
- Breaking similarity draws attention (Von Restorff Effect)

**Apply when:** Component styling, color systems, icon sets, typography hierarchy, status indicators.

---

## Law 10: Law of Uniform Connectedness

**Statement:** Elements that are visually connected (by lines, arrows, or shared movement) are perceived as more related than elements with no connection.

**Psychology:** Gestalt principle — visual connections override proximity and similarity as grouping cues.

**Design implications:**
- Use lines or dividers to connect related items (timeline, flow diagram)
- Shared motion connects elements (elements that animate together feel grouped)
- Visual connectors (progress steppers, breadcrumbs) show sequence and relationship
- Divider lines separate groups effectively

**Apply when:** Timelines, process flows, step indicators, navigation breadcrumbs, data relationships.

---

## Law 11: Miller's Law

**Statement:** The average person can hold approximately 7 (±2) items in their working memory at any given time.

**Psychology:** Working memory has fundamental capacity limits. Exceeding them causes information loss and decision fatigue.

**Design implications:**
- Chunk information into groups of 5-9 items
- Phone numbers are formatted in chunks (555-867-5309) for this reason
- Navigation groups should have 5-7 items max
- Use categories and subcategories for large information sets
- Don't require users to remember more than 3-4 things between screens
- Provide visible references rather than requiring recall

**Apply when:** Information architecture, navigation design, form design, dashboard layout, any listing.

**Measurable threshold:** 5-9 items per group, 3-4 items to remember across screens.

---

## Law 12: Occam's Razor

**Statement:** Among competing hypotheses that predict equally well, the simplest one should be selected. In design: the simplest solution that solves the problem is usually the best.

**Design implications:**
- Start with the minimum viable design, add complexity only when proven necessary
- If two designs solve the same problem, choose the simpler one
- Remove elements that don't directly serve the user's task
- Question every element: "Does this help the user accomplish their goal?"
- Complexity should be earned through user need, not assumed

**Apply when:** Every design decision. This is a meta-principle that governs all others.

---

## Law 13: Pareto Principle (80/20 Rule)

**Statement:** Roughly 80% of effects come from 20% of causes. In UX: 80% of users use 20% of features.

**Design implications:**
- Identify and prioritize the core 20% of features users actually use
- Make the most common actions the most prominent and accessible
- Don't give equal visual weight to rarely-used features
- Progressive disclosure: primary features visible, secondary features behind a click
- Optimize the critical path — the journey 80% of users take

**Apply when:** Feature prioritization, layout hierarchy, navigation structure, settings organization.

---

## Law 14: Parkinson's Law

**Statement:** Any task will inflate until all of the available time is spent.

**Design implications:**
- Set clear constraints on tasks (character limits, time limits, step counts)
- Provide clear completion points — users should know when they're "done"
- Break large tasks into smaller, completable chunks
- Show progress toward completion to maintain urgency
- Don't provide unlimited space for simple inputs (a 500px textarea for a "name" field invites unnecessary length)

**Apply when:** Form design, content creation flows, onboarding, task management interfaces.

---

## Law 15: Peak-End Rule

**Statement:** People judge an experience largely based on how they felt at its most intense point (peak) and at its end, rather than on the sum or average of every moment.

**Psychology:** Memory is biased toward extreme moments and endings. A great ending can redeem a mediocre experience; a bad ending can ruin a great one.

**Design implications:**
- Design memorable peak moments (delightful animations, celebration on completion, surprising value)
- End experiences positively (success confirmations, helpful next steps, gratitude messages)
- Don't end flows with errors, warnings, or upsells
- Checkout completion should feel like a celebration, not a receipt
- Onboarding should end with the user achieving something meaningful
- Even error flows should end with a constructive next step

**Apply when:** Onboarding, checkout, form completion, task completion, any multi-step flow ending.

---

## Law 16: Postel's Law (Robustness Principle)

**Statement:** Be liberal in what you accept, conservative in what you send.

**Design implications:**
- Accept input in multiple formats (with or without dashes in phone numbers, various date formats)
- Auto-format input for the user (add dashes to phone numbers, capitalize names)
- Anticipate common mistakes and handle them gracefully
- Output should always be clear, consistent, and unambiguous
- Search should be forgiving (handle typos, synonyms, partial matches)

**Apply when:** Form inputs, search functionality, data import, any user input field.

---

## Law 17: Serial Position Effect

**Statement:** Users tend to best remember the first and last items in a series.

**Psychology:** The primacy effect (first items) and recency effect (last items) are well-established memory biases.

**Design implications:**
- Place the most important items at the beginning and end of lists
- Navigation: most-used items first and last (e.g., Home first, Profile/Settings last)
- In bottom navigation bars, place key actions at the leftmost and rightmost positions
- Key information in emails or notifications should be at the top and bottom
- Middle items get less attention — don't bury critical information there

**Apply when:** Navigation ordering, list organization, content sequencing, bottom navigation bars.

---

## Law 18: Tesler's Law (Law of Conservation of Complexity)

**Statement:** For any system, there is a certain amount of complexity that cannot be reduced. It can only be moved from one place to another.

**Design implications:**
- When simplifying the UI, acknowledge that complexity must go somewhere (backend, defaults, progressive disclosure)
- Smart defaults absorb complexity on behalf of the user
- Don't push inherent complexity onto users through confusing interfaces
- Sometimes the right answer is a more complex backend to enable a simpler frontend
- Document where you've moved complexity and why

**Apply when:** Deciding how to handle complex workflows, settings, configurations, and multi-variable decisions.

---

## Law 19: Von Restorff Effect (Isolation Effect)

**Statement:** When multiple similar objects are present, the one that differs from the rest is most likely to be remembered.

**Psychology:** The brain naturally focuses on things that stand out from their surroundings. This is attention's survival mechanism.

**Design implications:**
- Make the primary CTA visually distinct from all other elements
- Use color, size, or style contrast to highlight important elements
- Don't overuse emphasis — if everything is bold, nothing is bold
- Pricing tables: highlight the recommended plan differently
- Notifications and alerts should visually break the pattern of surrounding content
- Use strategic contrast, not random variation

**Apply when:** CTAs, pricing tables, notifications, important alerts, feature highlighting.

**Caution:** Overusing distinctiveness dilutes its power. If everything is "special," nothing stands out.

---

## Law 20: Zeigarnik Effect

**Statement:** People remember uncompleted or interrupted tasks better than completed tasks.

**Psychology:** The brain maintains cognitive tension around unfinished tasks, keeping them in active memory.

**Design implications:**
- Progress indicators create a psychological pull toward completion
- Show what's been done and what remains (checklist, progress bar)
- "Profile 60% complete" motivates users to reach 100%
- Breaking tasks into small steps creates multiple completion moments
- Save progress so users can return to incomplete tasks
- Use empty states that show potential ("0 of 5 goals set")

**Apply when:** Onboarding, profile completion, multi-step processes, gamification, task management.
