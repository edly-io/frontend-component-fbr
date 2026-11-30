import React from 'react';
import {
  fireEvent, render, screen, waitFor,
} from '@testing-library/react';
import { Tooltip } from '@openedx/paragon';
import { DismissibleIconButtonWithTooltip, DismissibleOverlay } from '.';

it('opens on focus and closes on Escape while focus stays on the trigger', async () => {
  render(
    <DismissibleOverlay overlay={<Tooltip id="tip">More info</Tooltip>}>
      <button type="button">Info</button>
    </DismissibleOverlay>,
  );
  const trigger = screen.getByRole('button', { name: 'Info' });
  fireEvent.focus(trigger);
  expect(await screen.findByRole('tooltip')).toHaveTextContent('More info');

  fireEvent.keyDown(document, { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  expect(trigger).toBeInTheDocument();
});

it('stays open while the pointer moves from the trigger onto the tooltip', async () => {
  render(
    <DismissibleOverlay overlay={<Tooltip id="tip">More info</Tooltip>}>
      <button type="button">Info</button>
    </DismissibleOverlay>,
  );
  const trigger = screen.getByRole('button', { name: 'Info' });
  fireEvent.mouseOver(trigger);
  const tooltip = await screen.findByRole('tooltip');

  fireEvent.mouseOut(trigger);
  fireEvent.mouseEnter(tooltip);
  await new Promise(resolve => { setTimeout(resolve, 300); });
  expect(screen.getByRole('tooltip')).toBeInTheDocument();

  fireEvent.mouseLeave(tooltip);
  await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
});

it('gives the icon button a tooltip that closes on Escape', async () => {
  render(<DismissibleIconButtonWithTooltip alt="About this chart" src={() => null} tooltipContent="Weekly hours" />);
  const button = screen.getByRole('button', { name: 'About this chart' });
  fireEvent.focus(button);
  expect(await screen.findByRole('tooltip')).toHaveTextContent('Weekly hours');
  fireEvent.keyDown(document, { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
});
