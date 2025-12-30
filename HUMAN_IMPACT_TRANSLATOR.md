# The Human Impact Translator

## Overview

The **Human Impact Translator** is EchoCheck's secret weapon for making accessibility issues understandable to everyone—not just developers.

Instead of technical jargon like "Element has no accessible name", it provides **human-centered narratives** that explain what a disabled user actually experiences.

---

## The Problem It Solves

### Before (Technical)
```
❌ "Elements must have sufficient color contrast"
❌ "Image element missing alt attribute"  
❌ "Form element does not have an associated label"
```

**Issues:**
- No empathy or context
- Developers might not understand the real-world impact
- Stakeholders dismiss it as "technical debt"

### After (Human-Centered)
```
✅ "A person with low vision squints at the screen but can't make out 
   the faded gray text. They lean closer, zoom in 200%, but the words 
   remain a blur against the background."

✅ "A blind person using a screen reader hears: 'Image, image, image' 
   with no description. They have no idea if it's a product photo, 
   a meme, an infographic, or a critical diagram."

✅ "A screen reader user tabs to an empty input field and hears... nothing. 
   Or just 'Edit, blank'. They have no idea what data goes here."
```

**Benefits:**
- Creates empathy for disabled users
- Shows real consequences, not just technical violations
- Makes accessibility personal and urgent
- Helps non-technical stakeholders understand importance

---

## Architecture

### File Location
```
src/utils/humanImpactTranslator.ts
```

### Core Interface
```typescript
interface HumanImpact {
  /** What the user actually experiences (vivid, narrative) */
  userExperience: string;
  
  /** Concrete example showing the problem */
  example: string;
  
  /** Who is affected (specific disability types) */
  affectedUsers: string[];
  
  /** Real-world consequence of this issue */
  consequence: string;
}
```

### Main Function
```typescript
translateToHumanImpact(ruleId: string): HumanImpact
```

Takes an axe-core rule ID (e.g., `"color-contrast"`, `"button-name"`) and returns a rich, human-centered explanation.

---

## Top 5 Most Common Errors Covered

Based on WebAIM Million analysis, these are the most prevalent issues:

### 1. Color Contrast (`color-contrast`)
**Prevalence:** ~86% of home pages

**User Experience:**
> "A person with low vision squints at the screen but can't make out the faded gray text. They lean closer, zoom in 200%, but the words remain a blur against the background."

**Example:**
> Light gray text (#999) on white background = invisible. It's like trying to read a pencil sketch in fog. They see: "Som tng abt our servc" instead of "Something about our service".

**Affected Users:**
- People with low vision (246 million globally)
- People with color blindness (8% of men, 0.5% of women)
- Older adults with age-related vision decline
- Anyone using a screen in bright sunlight

**Consequence:**
> "They can't read essential information—pricing, instructions, error messages, calls-to-action. They give up and leave your site."

---

### 2. Missing Image Alt Text (`image-alt`)
**Prevalence:** ~58% of home pages

**User Experience:**
> "A blind person using a screen reader hears: 'Image, image, image' with no description. They have no idea if it's a product photo, a meme, an infographic, or a critical diagram."

**Example:**
> Instead of hearing "Red leather handbag with gold clasp, $299", they hear "Image". Instead of "Error: Payment failed icon", they hear "Image". They're navigating blind through visual content.

**Affected Users:**
- Blind users who rely on screen readers (2.2 billion with vision impairment)
- People with cognitive disabilities who use text-to-speech
- Users on slow connections where images don't load

**Consequence:**
> "They miss critical visual information—product details, error alerts, instructional diagrams, emotional context in articles. They can't make informed decisions."

---

### 3. Missing Form Labels (`label`)
**Prevalence:** ~54% of home pages

**User Experience:**
> "A screen reader user tabs to an empty input field and hears... nothing. Or just 'Edit, blank'. They have no idea what data goes here. Is it first name? Last name? Email? Credit card?"

**Example:**
> Form shows placeholder "Enter email" but no label. Screen reader says "Edit, text". User thinks: "Enter what? My name? Address? Password?" They type their name, submit, get an error. Still no clue what went wrong.

**Affected Users:**
- Screen reader users (blind, low vision)
- People with cognitive disabilities who need clear instructions
- Speech input users who say 'Click email' but can't find it
- Motor-impaired users who navigate by label

**Consequence:**
> "They can't complete forms—signups, checkouts, contact forms, applications. Form abandonment = lost customers, lost revenue."

---

### 4. Buttons Without Names (`button-name`)
**Prevalence:** ~27% of buttons

**User Experience:**
> "A screen reader user navigates through buttons and hears: 'Button, button, button'. No 'Submit', no 'Delete', no 'Close'—just generic 'Button' repeated endlessly."

**Example:**
> Three buttons on screen: [×] [✓] [↻]. Visual users see: close, confirm, refresh. Screen reader says: 'Button, button, button'. User guesses, clicks wrong one, deletes their work. Panic.

**Affected Users:**
- Screen reader users (can't see visual icons)
- Voice control users who say 'Click submit' but button has no name
- People with cognitive disabilities who need explicit labels

**Consequence:**
> "They click the wrong button—delete instead of save, submit instead of cancel, close instead of help. Critical actions become a dangerous guessing game."

---

### 5. Empty Links (`link-name`)
**Prevalence:** ~25% of links

**User Experience:**
> "A screen reader user scans the page for navigation links. They hear: 'Link, link, Read more, link, Click here, link'. No idea where any of these go. Every link is a mystery box."

**Example:**
> Page has links: "Read more", "Click here", "Learn more", ">". Screen reader provides zero context. User hears "Link, Read more" but read more ABOUT WHAT? Which article? Which product? They're lost.

**Affected Users:**
- Screen reader users navigating by links list
- Voice control users who say 'Click learn more' (5 matches, which one?)
- People with cognitive disabilities who need explicit context

**Consequence:**
> "They can't navigate effectively. They open 10 'Read more' links trying to find the right article. Or they give up because 'Click here' tells them nothing about the destination."

---

## How It's Used in EchoCheck

### 1. In the Audit Service
```typescript
// src/services/auditService.ts
import { translateToHumanImpact } from '@/utils/humanImpactTranslator';

function mapViolationToFinding(violation: any): A11yFinding[] {
  const humanImpact = translateToHumanImpact(violation.id);
  
  return violation.nodes.map((node: any) => ({
    // ... other fields
    userImpact: humanImpact.userExperience,
  }));
}
```

### 2. In Action Cards Component
```typescript
// src/components/ActionCards.tsx
import { 
  translateToHumanImpact,
  getConcreteExample,
  getRealWorldConsequence,
  getAffectedUsers,
} from '@/utils/humanImpactTranslator';

// Inside expanded card:
const humanImpact = translateToHumanImpact(finding.id);
const concreteExample = getConcreteExample(finding.id);
const consequence = getRealWorldConsequence(finding.id);
const affectedUsers = getAffectedUsers(finding.id);

// Display in rich UI sections
```

---

## UI Display

When a user expands an action card, they now see:

```
┌─────────────────────────────────────────┐
│ 👤 The Human Experience:                │
│ "A person with low vision squints..."   │
├─────────────────────────────────────────┤
│ Real-World Example:                     │
│ "Light gray text (#999) on white..."    │
├─────────────────────────────────────────┤
│ Who's Affected:                         │
│ • People with low vision (246M)         │
│ • People with color blindness (8%)      │
│ • Older adults with vision decline      │
├─────────────────────────────────────────┤
│ What Happens:                           │
│ "They can't read essential info..."     │
└─────────────────────────────────────────┘
```

---

## Helper Functions

### `getImpactSummary(ruleId: string): string`
Returns the first sentence for quick previews:
```typescript
getImpactSummary("color-contrast")
// → "A person with low vision squints at the screen but can't 
//    make out the faded gray text."
```

### `getConcreteExample(ruleId: string): string`
Returns the specific example:
```typescript
getConcreteExample("button-name")
// → "Three buttons on screen: [×] [✓] [↻]. Visual users see: 
//    close, confirm, refresh. Screen reader says: 'Button, 
//    button, button'..."
```

### `getAffectedUsers(ruleId: string): string[]`
Returns array of affected user groups:
```typescript
getAffectedUsers("image-alt")
// → ["Blind users who rely on screen readers", 
//    "People with cognitive disabilities...", ...]
```

### `getRealWorldConsequence(ruleId: string): string`
Returns the business/user impact:
```typescript
getRealWorldConsequence("label")
// → "They can't complete forms—signups, checkouts, contact 
//    forms, applications. Form abandonment = lost customers."
```

---

## Additional Mappings (Beyond Top 5)

The translator also includes human-centered translations for:
- `heading-order` - Confusing document structure
- `duplicate-id` - Broken interactive elements
- `html-has-lang` - Gibberish pronunciation
- `landmark-one-main` - 100+ Tabs to reach content
- `document-title` - Can't identify tabs

Each follows the same detailed format with user experience, examples, affected users, and consequences.

---

## Writing Style Guidelines

When adding new mappings, follow these principles:

### ✅ DO:
- **Use vivid, narrative language** - Make readers feel the frustration
- **Be specific** - "246 million people" not "many people"
- **Show, don't tell** - Describe the actual experience
- **Use concrete examples** - Show exact HTML and what users hear/see
- **Include statistics** - Add credibility and scale
- **Mention multiple user groups** - Not just "blind users"
- **Explain business impact** - Lost revenue, abandoned carts

### ❌ DON'T:
- Use technical jargon without explanation
- Be vague ("This causes problems")
- Assume readers understand accessibility
- Focus only on compliance ("violates WCAG")
- Ignore emotional/human element
- Forget about edge cases (mobile, slow connections)

---

## Impact

**Before Human Impact Translator:**
> "Your site has 15 color contrast violations."
> Developer: "Okay, I'll get to it eventually."

**After Human Impact Translator:**
> "246 million people with low vision can't read your gray text. 
> They're squinting, zooming 200%, but can't see your pricing, 
> your error messages, or your calls-to-action. They leave."
> Developer: "We need to fix this NOW."

---

## Future Enhancements

Potential additions:
- [ ] Video examples showing real screen reader users
- [ ] Audio clips of screen reader pronunciation issues
- [ ] Visual simulations (blur for low vision, grayscale for colorblind)
- [ ] User testimonials from disabled users
- [ ] Cost calculator (lost revenue from inaccessible sites)
- [ ] Priority scoring based on traffic + severity
- [ ] Translations to multiple languages
- [ ] Integration with user analytics

---

**The Human Impact Translator: Because accessibility is about people, not compliance.**
