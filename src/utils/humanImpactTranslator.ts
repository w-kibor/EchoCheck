/**
 * Human Impact Translator
 * 
 * Translates technical axe-core rule violations into human-centered sentences
 * that explain the REAL impact on disabled users, not just what's technically wrong.
 * 
 * Instead of: "Element has no accessible name"
 * We say: "A screen reader user will hear 'Button' but won't know what it does"
 */

export interface HumanImpact {
  /** The human-centered explanation of what a disabled user experiences */
  userExperience: string;
  
  /** Concrete example showing the problem */
  example: string;
  
  /** Who is affected (specific disability types) */
  affectedUsers: string[];
  
  /** Real-world consequence of this issue */
  consequence: string;
}

/**
 * Top 5 Most Common Web Accessibility Errors
 * Based on WebAIM Million analysis and axe-core reports
 */
export const HUMAN_IMPACT_MAP: Record<string, HumanImpact> = {
  /**
   * #1 Most Common Error: Low Color Contrast
   * Rule: color-contrast
   * ~86% of home pages have this issue
   */
  "color-contrast": {
    userExperience:
      "A person with low vision squints at the screen but can't make out the faded gray text. They lean closer, zoom in 200%, but the words remain a blur against the background.",
    example:
      'Light gray text (#999) on white background = invisible. It\'s like trying to read a pencil sketch in fog. They see: "Som tng abt our servc" instead of "Something about our service".',
    affectedUsers: [
      "People with low vision (246 million globally)",
      "People with color blindness (8% of men, 0.5% of women)",
      "Older adults with age-related vision decline",
      "Anyone using a screen in bright sunlight",
    ],
    consequence:
      "They can't read essential information—pricing, instructions, error messages, calls-to-action. They give up and leave your site.",
  },

  /**
   * #2 Most Common Error: Missing Image Alt Text
   * Rule: image-alt
   * ~58% of home pages have this issue
   */
  "image-alt": {
    userExperience:
      'A blind person using a screen reader hears: "Image, image, image" with no description. They have no idea if it\'s a product photo, a meme, an infographic, or a critical diagram.',
    example:
      'Instead of hearing "Red leather handbag with gold clasp, $299", they hear "Image". Instead of "Error: Payment failed icon", they hear "Image". They\'re navigating blind through visual content.',
    affectedUsers: [
      "Blind users who rely on screen readers (2.2 billion with vision impairment)",
      "People with cognitive disabilities who use text-to-speech",
      "Users on slow connections where images don't load",
    ],
    consequence:
      "They miss critical visual information—product details, error alerts, instructional diagrams, emotional context in articles. They can't make informed decisions.",
  },

  /**
   * #3 Most Common Error: Missing Form Labels
   * Rule: label, form-field-multiple-labels, label-content-name-mismatch
   * ~54% of home pages have this issue
   */
  label: {
    userExperience:
      'A screen reader user tabs to an empty input field and hears... nothing. Or just "Edit, blank". They have no idea what data goes here. Is it first name? Last name? Email? Credit card?',
    example:
      'Form shows placeholder "Enter email" but no label. Screen reader says "Edit, text". User thinks: "Enter what? My name? Address? Password?" They type their name, submit, get an error. Still no clue what went wrong.',
    affectedUsers: [
      "Screen reader users (blind, low vision)",
      "People with cognitive disabilities who need clear instructions",
      "Speech input users who say 'Click email' but can't find it",
      "Motor-impaired users who navigate by label",
    ],
    consequence:
      "They can't complete forms—signups, checkouts, contact forms, applications. Form abandonment = lost customers, lost revenue.",
  },

  /**
   * #4 Most Common Error: Buttons Without Names
   * Rule: button-name, input-button-name
   * ~27% of buttons have this issue
   */
  "button-name": {
    userExperience:
      "A screen reader user navigates through buttons and hears: 'Button, button, button'. No 'Submit', no 'Delete', no 'Close'—just generic 'Button' repeated endlessly.",
    example:
      "Three buttons on screen: [×] [✓] [↻]. Visual users see: close, confirm, refresh. Screen reader says: 'Button, button, button'. User guesses, clicks wrong one, deletes their work. Panic.",
    affectedUsers: [
      "Screen reader users (can't see visual icons)",
      "Voice control users who say 'Click submit' but button has no name",
      "People with cognitive disabilities who need explicit labels",
    ],
    consequence:
      "They click the wrong button—delete instead of save, submit instead of cancel, close instead of help. Critical actions become a dangerous guessing game.",
  },

  /**
   * #5 Most Common Error: Empty Links
   * Rule: link-name, link-in-text-block
   * ~25% of links have this issue
   */
  "link-name": {
    userExperience:
      'A screen reader user scans the page for navigation links. They hear: "Link, link, Read more, link, Click here, link". No idea where any of these go. Every link is a mystery box.',
    example:
      'Page has links: "Read more", "Click here", "Learn more", ">". Screen reader provides zero context. User hears "Link, Read more" but read more ABOUT WHAT? Which article? Which product? They\'re lost.',
    affectedUsers: [
      "Screen reader users navigating by links list",
      "Voice control users who say 'Click learn more' (5 matches, which one?)",
      "People with cognitive disabilities who need explicit context",
    ],
    consequence:
      'They can\'t navigate effectively. They open 10 "Read more" links trying to find the right article. Or they give up because "Click here" tells them nothing about the destination.',
  },

  // Additional common errors with human impact translations

  "heading-order": {
    userExperience:
      "A screen reader user jumps through headings to scan the page structure. Suddenly: H1, H1, H3, H5, H2. It's like a book with Chapter 1, Chapter 1, Section 5, Chapter 2. Total confusion.",
    example:
      'They try to understand the page hierarchy but headings jump around randomly. "Wait, are we in a subsection or a new section? Did I miss something? Let me re-read..." They waste time reorienting.',
    affectedUsers: [
      "Screen reader users who navigate by headings",
      "People with cognitive disabilities who rely on clear structure",
      "Dyslexic users who use headings as landmarks",
    ],
    consequence:
      "They can't understand the document structure. Can't quickly scan content. Can't jump to relevant sections. Everything takes 3x longer.",
  },

  "duplicate-id": {
    userExperience:
      "A screen reader clicks a button that says 'Edit profile' but nothing happens. They click again. Still nothing. The button is broken. Actually, it's working—but activating the WRONG element with the same ID.",
    example:
      "Two elements have id='submit'. User clicks 'Submit payment', but screen reader activates the hidden 'Submit newsletter' instead. No payment processed. User confused, frustrated.",
    affectedUsers: [
      "Screen reader users",
      "Keyboard-only users",
      "Voice control users",
    ],
    consequence:
      "Interactive elements become unreliable. Users click buttons that do unexpected things or nothing at all. They lose trust in the interface.",
  },

  "html-has-lang": {
    userExperience:
      'A French screen reader user visits your English site. Screen reader doesn\'t know it\'s English, so it pronounces everything with French phonetics. "Welcom to hour website" becomes gibberish sounds.',
    example:
      '"Welcome to our innovative solutions" pronounced with wrong language sounds completely unintelligible. Like hearing English read with Chinese phonetics. They hear nonsense.',
    affectedUsers: [
      "Screen reader users in any language",
      "Translation tool users",
      "Multi-lingual users",
    ],
    consequence:
      "Content becomes incomprehensible. Screen readers can't pronounce words correctly. Translation tools can't translate properly. Communication fails completely.",
  },

  "landmark-one-main": {
    userExperience:
      "A keyboard user wants to jump to the main content. They press 'M' for main landmark. Nothing happens. No main landmark exists. They're forced to Tab through 47 navigation links first.",
    example:
      "Page has header with 30 links, sidebar with 20 widgets, footer with 15 links. User just wants to read the article. But no <main> landmark means they can't skip to content. They Tab... and Tab... and Tab...",
    affectedUsers: [
      "Screen reader users who navigate by landmarks",
      "Keyboard-only users",
      "People with motor disabilities who can't use a mouse",
    ],
    consequence:
      "They waste minutes tabbing through navigation every single page load. 100 Tabs to reach content they could access in 1 keystroke with proper landmarks.",
  },

  "document-title": {
    userExperience:
      "A screen reader user opens 5 tabs researching products. Each tab is announced as 'Untitled page' or 'localhost:3000'. They can't tell which tab is which without clicking through each one.",
    example:
      "Shopping across multiple stores. 10 tabs open. All say 'Product page'. Which one was the blue jacket? Which was the red shoes? They have to click through every tab to find the right product.",
    affectedUsers: [
      "Screen reader users with multiple tabs",
      "People with cognitive disabilities who rely on tab titles",
      "Anyone using tab navigation",
    ],
    consequence:
      "They can't manage multiple tabs effectively. Can't find the right tab. Can't bookmark meaningfully. Tab management becomes impossible.",
  },
};

/**
 * Translates an axe-core rule ID to a human-centered impact description
 * 
 * @param ruleId - The axe-core rule ID (e.g., 'button-name', 'color-contrast')
 * @returns Human-centered explanation or a generic fallback
 */
export function translateToHumanImpact(ruleId: string): HumanImpact {
  return (
    HUMAN_IMPACT_MAP[ruleId] || {
      userExperience: `A disabled user encounters a barrier that makes this element difficult or impossible to use. They struggle, get frustrated, and may give up entirely.`,
      example: `Technical issue detected: ${ruleId}. This creates an accessibility barrier that prevents some users from accessing or using this content effectively.`,
      affectedUsers: [
        "Screen reader users",
        "Keyboard-only users",
        "People with vision, hearing, motor, or cognitive disabilities",
      ],
      consequence:
        "They may not be able to access this content or feature, forcing them to find workarounds or abandon the task entirely.",
    }
  );
}

/**
 * Gets a one-sentence summary of the human impact
 * Perfect for card summaries or quick explanations
 */
export function getImpactSummary(ruleId: string): string {
  const impact = translateToHumanImpact(ruleId);
  // Return first sentence of userExperience
  return impact.userExperience.split(".")[0] + ".";
}

/**
 * Gets the list of affected user groups
 */
export function getAffectedUsers(ruleId: string): string[] {
  return translateToHumanImpact(ruleId).affectedUsers;
}

/**
 * Gets a concrete example of the problem
 */
export function getConcreteExample(ruleId: string): string {
  return translateToHumanImpact(ruleId).example;
}

/**
 * Gets the real-world consequence
 */
export function getRealWorldConsequence(ruleId: string): string {
  return translateToHumanImpact(ruleId).consequence;
}
