import { useEffect, useRef } from 'react';

const FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex]';

export function useDialog(open, onClose) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function focusableElements() {
      return [...dialog.querySelectorAll(FOCUSABLE)].filter((element) =>
        element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0
      );
    }

    (focusableElements()[0] ?? dialog).focus({ preventScroll: true });

    function handleKeyDown(event) {
      if (event.defaultPrevented) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const elements = focusableElements();
      const active = document.activeElement;
      const first = elements[0] ?? dialog;
      const last = elements.at(-1) ?? dialog;
      const boundary = event.shiftKey ? first : last;
      if (active === boundary || !elements.includes(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [open]);

  return dialogRef;
}
