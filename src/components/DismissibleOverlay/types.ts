import type { ComponentProps, ReactElement, ReactNode } from 'react';
import type { IconButton } from '@openedx/paragon';

export interface DismissibleOverlayProps {
  /** The trigger element; it must be focusable for keyboard users. */
  children: ReactElement;
  /** The Tooltip or Popover to show. */
  overlay: ReactElement;
  placement?: 'auto' | 'top' | 'bottom' | 'left' | 'right';
  trigger?: ('hover' | 'focus' | 'click')[];
  delay?: number | { show: number; hide: number };
}

export type DismissibleIconButtonWithTooltipProps = ComponentProps<typeof IconButton> & {
  /** The tooltip text. */
  tooltipContent: ReactNode;
  tooltipPlacement?: 'auto' | 'top' | 'bottom' | 'left' | 'right';
};
