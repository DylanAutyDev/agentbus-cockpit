// Whether this browser has already been asked about the setup guide. It is
// kept in the browser, not on control: the question is about this person's
// first visit, not about the data folder.
export const GUIDE_PROMPT_KEY = 'agentbus.guide.prompted';

// A browser that refuses storage must not keep the cockpit from rendering:
// read it as unanswered (the prompt may show), and let an answer close it for
// this visit even when it cannot be kept.
export function guidePromptAnswered(): boolean {
  try {
    return localStorage.getItem(GUIDE_PROMPT_KEY) === '1';
  } catch {
    return false;
  }
}

export function answerGuidePrompt(): void {
  try {
    localStorage.setItem(GUIDE_PROMPT_KEY, '1');
  } catch {
    // The current visit already closed the prompt; a later visit may ask again.
  }
}
