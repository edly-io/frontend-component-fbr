import React, { useId } from 'react';
import { IconButton, Tooltip } from '@openedx/paragon';
import DismissibleOverlay from './DismissibleOverlay';
import { DismissibleIconButtonWithTooltipProps } from './types';

/**
 * Paragon IconButtonWithTooltip whose tooltip closes on Escape and can be hovered (WCAG 1.4.13).
 */
const DismissibleIconButtonWithTooltip = ({
  tooltipContent, tooltipPlacement = 'top', ...iconButtonProps
}: DismissibleIconButtonWithTooltipProps) => {
  const tooltipId = useId();
  return (
    <DismissibleOverlay
      placement={tooltipPlacement}
      overlay={(
        <Tooltip id={tooltipId} variant={iconButtonProps.invertColors ? 'light' : undefined}>
          {tooltipContent}
        </Tooltip>
      )}
    >
      <IconButton {...iconButtonProps} />
    </DismissibleOverlay>
  );
};

export default DismissibleIconButtonWithTooltip;
