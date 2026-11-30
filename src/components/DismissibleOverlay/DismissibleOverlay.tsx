import React, {
  cloneElement, useCallback, useEffect, useRef, useState,
} from 'react';
import { OverlayTrigger } from '@openedx/paragon';
import { DismissibleOverlayProps } from './types';

const HIDE_DELAY_MS = 150;

/**
 * Paragon OverlayTrigger for tooltips and hover cards that meets WCAG 1.4.13:
 * it closes on Escape without moving focus, and stays open while the pointer
 * moves from the trigger onto it.
 */
const DismissibleOverlay = ({
  children, overlay, placement = 'top', trigger = ['hover', 'focus'], delay,
}: DismissibleOverlayProps) => {
  const [show, setShow] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>();
  const pointerOnOverlay = useRef(false);

  const cancelHide = () => clearTimeout(hideTimer.current);

  const hide = useCallback(() => {
    cancelHide();
    setShow(false);
  }, []);

  const handleToggle = (nextShow: boolean) => {
    cancelHide();
    if (nextShow) {
      setShow(true);
      return;
    }
    hideTimer.current = setTimeout(() => {
      if (!pointerOnOverlay.current) { setShow(false); }
    }, HIDE_DELAY_MS);
  };

  useEffect(() => cancelHide, []);

  useEffect(() => {
    if (!show) { return undefined; }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { hide(); }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [show, hide]);

  const hoverableOverlay = cloneElement(overlay, {
    onMouseEnter: (event: React.MouseEvent) => {
      pointerOnOverlay.current = true;
      cancelHide();
      overlay.props.onMouseEnter?.(event);
    },
    onMouseLeave: (event: React.MouseEvent) => {
      pointerOnOverlay.current = false;
      hide();
      overlay.props.onMouseLeave?.(event);
    },
  });

  return (
    <OverlayTrigger
      placement={placement}
      trigger={trigger}
      delay={delay}
      overlay={hoverableOverlay}
      show={show}
      onToggle={handleToggle}
    >
      {children}
    </OverlayTrigger>
  );
};

export default DismissibleOverlay;
