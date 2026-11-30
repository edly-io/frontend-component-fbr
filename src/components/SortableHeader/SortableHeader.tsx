import React, { ReactNode, useCallback } from 'react';
import { SortableColumn } from './types';
import './SortableHeader.scss';

const ariaSort = (column: SortableColumn) => {
  if (!column.isSorted) { return 'none'; }
  return column.isSortedDesc ? 'descending' : 'ascending';
};

/**
 * Header for a sortable Paragon DataTable column. Paragon only puts a click
 * handler on the <th>, so keyboard users can't sort and screen readers aren't
 * told the column sorts. This renders the label as a button and keeps
 * aria-sort on the header cell in step with the current order.
 */
export const SortableHeader = ({ column, label }: { column: SortableColumn; label: ReactNode }) => {
  const sort = ariaSort(column);
  const syncHeaderCell = useCallback((button: HTMLButtonElement | null) => {
    button?.closest('th')?.setAttribute('aria-sort', sort);
  }, [sort]);
  return (
    <button
      ref={syncHeaderCell}
      type="button"
      className="fbr-sortable-header"
      onClick={(event) => {
        event.stopPropagation();
        column.getSortByToggleProps?.().onClick?.(event);
      }}
    >
      {label}
    </button>
  );
};

/** Gives every sortable column with a text header a keyboard-operable sort button. */
export const withSortableHeaders = <T extends { Header?: unknown; disableSortBy?: boolean }>(columns: T[]): T[] => (
  columns.map((col) => {
    if (col.disableSortBy || typeof col.Header !== 'string') { return col; }
    const label = col.Header;
    return {
      ...col,
      // eslint-disable-next-line react/no-unstable-nested-components
      Header: ({ column }: { column: SortableColumn }) => (
        column.canSort ? <SortableHeader column={column} label={label} /> : label
      ),
    };
  })
);
