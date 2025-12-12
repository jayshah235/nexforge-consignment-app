import { useState, useEffect, useCallback } from "react";

type HttpGetHookReturn<T> = {
  loading: boolean;
  error: string | null;
  data: T | null;
  httpGet: () => Promise<void>;
};

type ResponseData = {
  status?: boolean;
  message?: string;
  error?: string;
  [key: string]: unknown;
};

export const HttpGetHook = <T = ResponseData,>(
  url: string,
  autoFetch: boolean = true
): HttpGetHookReturn<T> => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const fetchData = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const sendRequest = await fetch(url, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          accept: "application/json",
        },
      });

      const convertResponseToJson: T & ResponseData = await sendRequest.json();

      if (sendRequest.status === 401) {
        // Optional: initiate logout if authenticated
      }

      if (sendRequest.ok) {
        setData(convertResponseToJson);
      } else {
        throw new Error(
          convertResponseToJson.error ||
            convertResponseToJson.message ||
            "Failed to fetch data"
        );
      }
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [autoFetch, fetchData]);

  return { loading, httpGet: fetchData, error, data };
};
