# Nielsen's 10 Usability Heuristics — Detailed Reference

> **TL;DR:** 10 heurísticas de Nielsen con implementación concreta: visibilidad, correspondencia, control, consistencia, prevención errores, reconocimiento, flexibilidad, estética, recuperación, ayuda.

This document provides comprehensive guidance for each of Nielsen's 10 Usability Heuristics. For each heuristic, you'll find: what it means, why it matters, how to implement it, what violations look like, and concrete examples.

## Table of Contents

1. H1: Visibility of System Status
2. H2: Match Between System and Real World
3. H3: User Control and Freedom
4. H4: Consistency and Standards
5. H5: Error Prevention
6. H6: Recognition Rather Than Recall
7. H7: Flexibility and Efficiency of Use
8. H8: Aesthetic and Minimalist Design
9. H9: Help Users Recognize, Diagnose, and Recover from Errors
10. H10: Help and Documentation

---

## H1: Visibility of System Status

**Principle:** The system should always keep users informed about what is going on, through appropriate feedback within reasonable time.

**Why it matters:** When users don't know what's happening, they feel lost, anxious, or frustrated. They may click buttons multiple times, abandon tasks, or assume something is broken.

**Implementation guidance:**
- Show loading indicators for any operation that takes more than 300ms
- Use progress bars for multi-step processes or operations with known duration
- Provide real-time validation feedback on form inputs
- Show clear state indicators (selected, active, processing, complete)
- Display confirmation after successful actions ("Item saved", "Email sent")
- Show the current position in multi-step flows (step 2 of 4)
- Update counters and badges in real-time when data changes

**Common violations:**
- Button click produces no visible response
- Form submission with no loading indicator
- Background processes with no progress indication
- File uploads without progress feedback
- Navigation that doesn't indicate current location
- Tabs or sections that don't show active state

**Aplicación en diseño:**
- Every button must have at minimum: default, hover, active, loading, and disabled states
- Forms must show validation state in real-time (success checkmark, error message)
- Multi-step flows need a visible progress indicator (stepper, progress bar, breadcrumb)
- Page transitions should include loading skeletons or spinners
- Success and error states must be explicitly designed, not afterthoughts

---

## H2: Match Between System and Real World

**Principle:** The system should speak the users' language, with words, phrases, and concepts familiar to the user, rather than system-oriented terms. Follow real-world conventions, making information appear in a natural and logical order.

**Why it matters:** Users bring expectations from their daily lives and other products they use. When interfaces use unfamiliar terms or unconventional patterns, users have to stop and think instead of flowing through tasks.

**Implementation guidance:**
- Use terminology your users would use, not internal jargon or technical terms
- Follow real-world metaphors (trash can for delete, folder for file organization)
- Present information in order users expect (chronological, alphabetical, by importance)
- Use familiar date formats, currency symbols, and units
- Icons should match real-world objects or widely-understood conventions
- Labels should describe what happens from the user's perspective ("Save my progress" not "Persist state")

**Common violations:**
- Error messages with HTTP codes ("Error 403") instead of human language
- Using internal product names users don't know
- Dates in programmer format (2024-01-15T14:30:00Z) instead of human format
- Actions labeled with system verbs ("Execute", "Invoke") instead of user verbs ("Send", "Create")
- Navigation organized by system architecture instead of user mental models

**Aplicación en diseño:**
- All text in interfaces must use plain, user-centered language
- Icons must be recognizable without labels, or paired with labels
- Date/time displays must use locale-appropriate human-readable formats
- Error messages must explain what happened in words a non-technical person understands

---

## H3: User Control and Freedom

**Principle:** Users often perform actions by mistake. They need a clearly marked "emergency exit" to leave the unwanted state without having to go through an extended process.

**Why it matters:** Without escape routes, users feel trapped. They become anxious about making mistakes because they can't undo them. This kills exploration and learning.

**Implementation guidance:**
- Provide undo for all reversible actions
- Include cancel buttons on all forms and dialogs
- Support browser back button behavior
- Allow users to dismiss modals, drawers, and overlays easily
- Provide "close" or "X" buttons on all popups and notifications
- Don't auto-save without clear indication and the ability to revert
- Confirmation dialogs before destructive actions (delete, send, publish)

**Common violations:**
- Modal dialogs without close button or ESC key support
- Multi-step wizards with no back button
- Forms that can't be cancelled midway
- Irreversible actions without confirmation
- Forced completion flows with no exit
- Auto-advance carousels with no pause control

**Aplicación en diseño:**
- Every modal must have: close button (X), ESC key support, and click-outside-to-dismiss
- Every form must have a cancel/back option
- Every destructive action (delete, remove, clear) must have a confirmation step
- Multi-step flows must support going back to previous steps

---

## H4: Consistency and Standards

**Principle:** Users should not have to wonder whether different words, situations, or actions mean the same thing. Follow platform conventions.

**Why it matters:** Inconsistency forces users to re-learn patterns they already know. It creates cognitive overhead and makes interfaces feel unpolished and unreliable.

**Implementation guidance:**
- Use design system components consistently throughout the interface
- Follow platform conventions (iOS patterns on iOS, Material Design on Android, web standards on web)
- Maintain consistent terminology — if you call it "Project" in one place, don't call it "Workspace" elsewhere
- Consistent visual patterns: same type of action should look the same everywhere
- Consistent behavior: similar interactions should work the same way
- Consistent placement: navigation, actions, and content should be in predictable locations

**Common violations:**
- Different button styles for the same type of action
- Mixed terminology for the same concept
- Navigation in different positions on different pages
- Icons that mean different things in different contexts
- Different interaction patterns for similar components (some modals close on click-outside, others don't)

**Aplicación en diseño:**
- Reuse design system components — don't create one-off variants
- Primary actions always in the same visual style and position
- Consistent spacing, color, and typography across all screens
- Same interaction patterns for same component types throughout

---

## H5: Error Prevention

**Principle:** Even better than good error messages is a careful design which prevents a problem from occurring in the first place.

**Why it matters:** Prevention is always better than recovery. When you stop errors before they happen, users have smoother, faster experiences and feel more confident.

**Implementation guidance:**
- Input constraints (character limits, allowed characters, format masks)
- Disable actions until preconditions are met (disabled submit until form is valid)
- Inline validation as users type, before they submit
- Smart defaults that reduce the chance of incorrect selection
- Confirmation steps for high-stakes actions
- Clear affordances that communicate what's expected (placeholder text, helper text)
- Auto-formatting inputs (phone numbers, credit cards, dates)

**Common violations:**
- Allowing form submission with empty required fields
- No character limit on fields that have backend limits
- Free-text input where structured input (dropdown, date picker) would prevent errors
- Submit buttons enabled before form is valid
- No confirmation before sending an email to 500 people

**Aplicación en diseño:**
- Forms must show required field indicators
- Inputs must have appropriate types (email, phone, date) to leverage native validation
- Destructive actions must require explicit confirmation
- Disable submit buttons until minimum valid data is provided
- Show character counts for fields with limits

---

## H6: Recognition Rather Than Recall

**Principle:** Minimize the user's memory load by making objects, actions, and options visible. The user should not have to remember information from one part of the dialogue to another.

**Why it matters:** Human working memory is limited (Miller's Law: 7±2 items). Interfaces that demand recall instead of offering recognition create mental strain and increase errors.

**Implementation guidance:**
- Show options in dropdowns, menus, and lists rather than requiring users to type from memory
- Display recently used items and frequently accessed features
- Provide search with suggestions and auto-complete
- Use breadcrumbs so users know where they are
- Show all relevant information in context — don't require users to navigate away to find data they need
- Label icons — don't rely on users remembering icon meanings
- Provide visual previews (thumbnails, previews of templates)

**Common violations:**
- Command-line style input where a visual selector would work
- Icon-only toolbars without labels or tooltips
- References to information on previous screens ("enter the code from step 2")
- Form fields that require memorization of codes or identifiers
- Navigation without breadcrumbs in deep hierarchies

**Aplicación en diseño:**
- Use dropdowns and selectors instead of free-text where options are known
- Include breadcrumbs in any interface deeper than 2 levels
- Provide auto-complete/suggestions on search inputs
- Always pair icons with labels (or at minimum, tooltips)
- Show relevant context inline — don't make users navigate to find needed information

---

## H7: Flexibility and Efficiency of Use

**Principle:** Accelerators — unseen by the novice user — may speed up interaction for the expert user. Allow users to tailor frequent actions.

**Why it matters:** Novices and experts have different needs. Interfaces that only serve one group frustrate the other. Flexibility means both can work efficiently.

**Implementation guidance:**
- Keyboard shortcuts for common actions
- Power-user features (bulk operations, advanced filters, saved views)
- Customizable dashboards or layouts
- Quick-action buttons for frequent tasks
- Contextual shortcuts (right-click menus, swipe actions)
- Saved preferences and recent items
- Progressive disclosure: simple view by default, advanced options available

**Common violations:**
- No keyboard shortcuts for any actions
- No way to perform bulk operations (must edit one item at a time)
- Forced step-by-step wizard for actions expert users could do quickly
- No way to customize frequently-used workflows
- Same lengthy process every time, regardless of user experience level

**Aplicación en diseño:**
- Design both simple and advanced paths for complex features
- Include keyboard shortcut hints in tooltips
- Support batch operations where applicable
- Allow customization of dashboards and views
- Progressive disclosure: primary controls visible, advanced controls accessible but not overwhelming

---

## H8: Aesthetic and Minimalist Design

**Principle:** Dialogues should not contain information which is irrelevant or rarely needed. Every extra unit of information in a dialogue competes with the relevant units of information and diminishes their relative visibility.

**Why it matters:** Visual noise makes it harder to find what matters. Clean, focused interfaces let users accomplish tasks without distraction. This isn't about making things pretty — it's about making things clear.

**Implementation guidance:**
- Show only the information needed for the current task
- Use progressive disclosure to hide secondary information
- Remove decorative elements that don't serve a purpose
- Ensure visual hierarchy makes the primary action obvious
- Use whitespace intentionally to separate and group content
- Reduce visual weight of secondary/tertiary elements
- Limit color palette to what's needed for communication

**Common violations:**
- Screens packed with every possible feature visible at once
- Decorative elements that add visual weight without purpose
- Multiple competing calls-to-action with equal visual weight
- Long walls of text when bullet points or summaries would serve
- Busy backgrounds that compete with foreground content
- Overuse of bold, color, or emphasis making nothing stand out

**Aplicación en diseño:**
- Every element on screen must earn its place — ask "does the user need this right now?"
- Primary action must be visually distinct from everything else
- Use whitespace generously — let content breathe
- Limit visible information and use expand/collapse for details
- Secondary actions should be visually subordinate to primary actions

---

## H9: Help Users Recognize, Diagnose, and Recover from Errors

**Principle:** Error messages should be expressed in plain language (no codes), precisely indicate the problem, and constructively suggest a solution.

**Why it matters:** Bad error messages leave users stuck. Good error messages are a second chance — they help users understand what went wrong and fix it quickly.

**Implementation guidance:**
- Write error messages in plain, non-technical language
- Be specific about what went wrong ("Password must be at least 8 characters" not "Invalid input")
- Always suggest a next step or solution
- Place error messages near the problem (inline with the field, not in a banner at the top)
- Use a polite, non-blaming tone ("We couldn't find that page" not "You entered an invalid URL")
- Provide recovery actions (retry button, alternative path, support contact)
- Differentiate between user errors and system errors

**Common violations:**
- "An error occurred" with no specifics
- HTTP status codes shown to users (404, 500, 403)
- Stack traces or debug information visible to end users
- Error messages at the top of the page instead of inline with the field
- Blaming language ("You failed to provide a valid email")
- No suggested fix or next step

**Aplicación en diseño:**
- Every form field must have an inline error state with a helpful message
- Error messages must be in plain language and suggest a fix
- System error pages must have: friendly message, retry action, alternative path, support link
- Error states must include an icon plus text (never color alone)

---

## H10: Help and Documentation

**Principle:** Even though it is better if the system can be used without documentation, it may be necessary to provide help and documentation. Any such information should be easy to search, focused on the user's task, list concrete steps, and not be too large.

**Why it matters:** Users shouldn't need a manual, but when they get stuck, help must be accessible and useful. Good contextual help reduces support tickets and user frustration.

**Implementation guidance:**
- Provide contextual help (tooltips, helper text) at points of potential confusion
- Include onboarding flows for first-time users (guided tours, welcome wizards)
- Make help searchable
- Write task-focused documentation (how to accomplish X) not feature-focused (what button Y does)
- Use progressive disclosure in help — basic info first, details available if needed
- Provide empty-state guidance (when a list is empty, show how to add items)

**Common violations:**
- No help available at all
- Help content that describes features instead of answering user questions
- Help buried in a separate knowledge base with no in-app access
- Empty states with no guidance ("No items found" with no action)
- Complex features with no onboarding or explanation
- Tooltips that repeat the label instead of providing useful context

**Aplicación en diseño:**
- Complex inputs must have helper text or tooltips explaining what's expected
- Empty states must suggest an action ("No projects yet. Create your first project →")
- First-time experiences should include guidance or onboarding hints
- Error states should include links to help documentation when relevant
