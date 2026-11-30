import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { DataTable } from '@openedx/paragon';
import { withSortableHeaders } from './SortableHeader';

const DATA = [{ name: 'Beta' }, { name: 'Alpha' }];

const renderTable = () => render(
  <DataTable isSortable data={DATA} itemCount={DATA.length} columns={withSortableHeaders([{ Header: 'Name', accessor: 'name' }])}>
    <DataTable.Table />
  </DataTable>,
);

it('renders the sortable column label as a button and keeps aria-sort on the header cell', () => {
  renderTable();
  const button = screen.getByRole('button', { name: 'Name' });
  const header = button.closest('th');
  expect(header).toHaveAttribute('aria-sort', 'none');

  fireEvent.click(button);
  expect(header).toHaveAttribute('aria-sort', 'ascending');
  expect(screen.getAllByRole('cell').map((cell) => cell.textContent)).toEqual(['Alpha', 'Beta']);

  fireEvent.click(button);
  expect(header).toHaveAttribute('aria-sort', 'descending');
});

it('leaves columns that cannot sort as plain text', () => {
  render(
    <DataTable isSortable data={DATA} itemCount={DATA.length} columns={withSortableHeaders([{ Header: 'Name', accessor: 'name', disableSortBy: true }])}>
      <DataTable.Table />
    </DataTable>,
  );
  expect(screen.queryByRole('button', { name: 'Name' })).not.toBeInTheDocument();
});
