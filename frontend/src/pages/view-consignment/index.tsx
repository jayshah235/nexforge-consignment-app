import { useEffect, useState, useCallback } from "react";
import Table from "../../components/table";
import { columns } from "./data";
import { HttpGetHook } from "../../services/httpGetHook";
import { useSocket, useSocketEvent } from "../../services/socketHook";
import { Loader } from "../../components/loader";
import { api } from "../../config/api";
import styles from "./styles.module.scss";

interface Consignment {
  id: string;
  source: string;
  destination: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
    unit: string;
  };
  createdAt: string;
}

interface TableData {
  source: string;
  destination: string;
  weight: number;
  units: string;
  width: number;
  height: number;
  depth: number;
}

const ViewConsignment = () => {
  const [tableData, setTableData] = useState<TableData[]>([]);
  const { socket, connected } = useSocket();
  const { loading, error, data, httpGet } = HttpGetHook<Consignment[]>(
    api.consignment,
    true
  );

  const transformToTableData = useCallback(
    (consignments: Consignment[]): TableData[] => {
      return consignments.map((consignment) => ({
        source: consignment.source,
        destination: consignment.destination,
        weight: consignment.weight,
        units:
          consignment.dimensions.unit === "cm"
            ? "Centimetres (cm)"
            : "Millimetres (mm)",
        width: consignment.dimensions.width,
        height: consignment.dimensions.height,
        depth: consignment.dimensions.depth,
      }));
    },
    []
  );

  // Update table data when API data changes
  useEffect(() => {
    if (data && Array.isArray(data)) {
      setTableData(transformToTableData(data));
    }
  }, [data, transformToTableData]);

  useSocketEvent<Consignment>(
    socket,
    "consignment:created",
    (newConsignment) => {
      setTableData((prev) => [
        ...prev,
        {
          source: newConsignment.source,
          destination: newConsignment.destination,
          weight: newConsignment.weight,
          units:
            newConsignment.dimensions.unit === "cm"
              ? "Centimetres (cm)"
              : "Millimetres (mm)",
          width: newConsignment.dimensions.width,
          height: newConsignment.dimensions.height,
          depth: newConsignment.dimensions.depth,
        },
      ]);
      // Optionally refetching to ensure data consistency
      httpGet();
    }
  );

  if (!loading && error) {
    return (
      <section className={styles.container}>
        <div style={{ color: "red" }}>Error: {error}</div>
        <button onClick={() => httpGet()}>Retry</button>
      </section>
    );
  }

  return (
    <>
      {loading && <Loader />}
      <section className={styles.container}>
        {!loading && !connected && (
          <div style={{ marginBottom: "10px", color: "orange" }}>
            Socket not connected. Live updates may not work.
          </div>
        )}
        <Table headerData={columns} columnData={tableData} />
      </section>
    </>
  );
};

export default ViewConsignment;
