import { Table } from '@heroui/react';
import type { ReactNode } from 'react';

type Props = { label: string; columns: string[]; rows: ReactNode[][] };

// HeroUI's Table for the small static tables in the write-ups. The first column labels each row.
export function DataTable({ label, columns, rows }: Props) {
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label={label}>
          <Table.Header>
            {columns.map((column, i) => (
              <Table.Column key={column || i} isRowHeader={i === 0}>
                {column}
              </Table.Column>
            ))}
          </Table.Header>
          <Table.Body>
            {rows.map((row, i) => (
              <Table.Row key={i}>
                {row.map((cell, j) => (
                  <Table.Cell key={j}>{cell}</Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}
