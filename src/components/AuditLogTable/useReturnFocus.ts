import { useEffect, useState } from 'react';

const findReplacement = (trigger: HTMLElement) => {
  const label = trigger.getAttribute('aria-label');
  if (!label) { return null; }
  return Array.from(document.querySelectorAll<HTMLElement>(`${trigger.tagName}[aria-label]`))
    .find((el) => el.getAttribute('aria-label') === label) || null;
};

/**
 * Sends focus back to the control that opened a modal once the modal unmounts,
 * however it was closed (Close button, X or Escape). The trigger is read during
 * the first render, before the modal moves focus inside itself. If the table
 * re-rendered its rows meanwhile, the same control is found again by its name.
 */
const useReturnFocus = () => {
  const [trigger] = useState(() => (typeof document === 'undefined' ? null : document.activeElement as HTMLElement | null));
  useEffect(() => () => {
    setTimeout(() => {
      if (!trigger || trigger === document.body) { return; }
      (trigger.isConnected ? trigger : findReplacement(trigger))?.focus();
    });
  }, [trigger]);
};

export default useReturnFocus;
