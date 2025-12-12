import { memo, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
  type Row,
} from "@tanstack/react-table";
import styles from "./style.module.scss";

interface TableProps<TData extends object> {
  headerData: ColumnDef<TData, any>[];
  columnData: TData[];
  handleClick?: (row: Row<TData>) => void;
}

function Table<TData extends object>({
  headerData,
  columnData,
  handleClick,
}: TableProps<TData>) {
  const columns = useMemo(() => headerData, [headerData]);
  const data = useMemo(() => columnData, [columnData]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table} cellSpacing={0}>
        <thead className={styles.tableHeading}>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className={styles.tableHeading} scope="col">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        {table.getRowModel().rows?.length ? (
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className={styles.tableBodyRow}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, {
                      ...cell.getContext(),
                      handleClick,
                    })}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ) : (
          <tbody>
            <tr>
              <td colSpan={columns.length} className={styles.noReordFoundText}>
                No records found
              </td>
            </tr>
          </tbody>
        )}
      </table>
    </div>
  );
}

export default memo(Table) as typeof Table;
