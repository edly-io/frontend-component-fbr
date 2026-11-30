import React from 'react';
import { Badge, Tooltip } from '@openedx/paragon';
import { DismissibleOverlay } from '../DismissibleOverlay';

const TOOLTIP_TEXT = "You're on the instructor roster for this session. You can see the session and its attendance, but mutations remain admin-only.";

const InstructingBadge = () => (
  <DismissibleOverlay
    placement="top"
    overlay={<Tooltip id="instructing-tip">{TOOLTIP_TEXT}</Tooltip>}
  >
    <Badge variant="info" tabIndex={0}>Instructing</Badge>
  </DismissibleOverlay>
);

export default InstructingBadge;
