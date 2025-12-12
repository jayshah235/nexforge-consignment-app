import type { ColumnDef } from "@tanstack/react-table";

interface User {
  source: string;
  destination: string;
  weight: number;
  units: string;
  width: number;
  height: number;
  depth: number;
}

export const columns: ColumnDef<User>[] = [
  {
    header: "Source",
    accessorKey: "source",
  },
  {
    header: "Destination",
    accessorKey: "destination",
  },
  {
    header: "Weight",
    accessorKey: "weight",
  },
  {
    header: "Units",
    accessorKey: "units",
  },
  {
    header: "Width",
    accessorKey: "width",
  },
  {
    header: "Height",
    accessorKey: "height",
  },
  {
    header: "Depth",
    accessorKey: "depth",
  },
];
