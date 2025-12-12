import { useState } from "react";
import type { AppDispatch } from "../store/store";
import { useDispatch } from "react-redux";
import { showToast } from "../store/toastSlice";

type HttpPostHookReturn<T> = {
  loading: boolean;
  error: string | null;
  httpPost: (
    url: string,
    payload?: any,
    showToastMessage?: boolean
  ) => Promise<T | undefined>;
};

type ResponseData = {
  status: boolean;
  message?: string;
  error?: string;
  [key: string]: any;
};

export const HttpPostHook = <T = ResponseData,>(
  method: string = "POST",
  isNormal: boolean = true
): HttpPostHookReturn<T> => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();

  const normalHeader = {
    "Content-Type": "application/json",
    accept: "text/plain",
  };

  const documentHeader = {
    accept: "data",
  };

  const httpPost = async (
    url: string,
    payload?: any,
    showToastMessage: boolean = true
  ): Promise<T | undefined> => {
    try {
      setLoading(true);
      const sendRequest = await fetch(url, {
        method: method,
        credentials: "include",
        headers: isNormal ? normalHeader : documentHeader,
        body: isNormal ? JSON.stringify(payload) : payload,
      });

      if (sendRequest.status === 401) {
        // Optional: initiate logout if authenticated
      }

      // Handle non-OK responses
      if (!sendRequest.ok) {
        let errorData;
        try {
          errorData = await sendRequest.json();
        } catch {
          errorData = {
            message: `Request failed with status ${sendRequest.status}`,
          };
        }
        const errorMessage =
          errorData.message ||
          errorData.error ||
          `Request failed with status ${sendRequest.status}`;
        throw new Error(errorMessage);
      }

      const convertResponseToJson: T & ResponseData = await sendRequest.json();

      // Check if response has status field (for compatibility with different API formats)
      if (convertResponseToJson.status !== undefined) {
        if (convertResponseToJson.status) {
          if (showToastMessage && convertResponseToJson.message) {
            dispatch(
              showToast({
                message: convertResponseToJson.message,
                status: true,
              })
            );
          }
        } else {
          throw new Error(convertResponseToJson.error || "Unknown error");
        }
      } else {
        if (showToastMessage) {
          dispatch(
            showToast({
              message: "Consignment created successfully!",
              status: true,
            })
          );
        }
      }

      return convertResponseToJson;
    } catch (err: any) {
      if (showToastMessage) {
        dispatch(
          showToast({
            message: err.message,
            status: true,
          })
        );
      }
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, httpPost, error };
};
