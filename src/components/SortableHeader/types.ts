import React from 'react';

/** The parts of a react-table column the sortable header needs. */
export interface SortableColumn {
  canSort?: boolean;
  isSorted?: boolean;
  isSortedDesc?: boolean;
  getSortByToggleProps?: () => { onClick?: (event: React.MouseEvent) => void };
}
