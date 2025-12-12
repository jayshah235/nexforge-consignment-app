import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";

type SocketHookReturn = {
  socket: Socket | null;
  connected: boolean;
  error: string | null;
};

type SocketEventCallback<T = any> = (data: T) => void;

export const useSocket = (
  url: string = "http://localhost:3001"
): SocketHookReturn => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!socketRef.current) {
      const newSocket = io(url, {
        transports: ["websocket"],
      });

      newSocket.on("connect", () => {
        setConnected(true);
        setError(null);
      });

      newSocket.on("disconnect", () => {
        setConnected(false);
      });

      newSocket.on("connect_error", (err) => {
        setError(err.message);
        setConnected(false);
      });

      socketRef.current = newSocket;
      setSocket(newSocket);
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        setSocket(null);
        setConnected(false);
      }
    };
  }, [url]);

  return { socket, connected, error };
};

export const useSocketEvent = <T = any,>(
  socket: Socket | null,
  eventName: string,
  callback: SocketEventCallback<T>
): void => {
  useEffect(() => {
    if (!socket) return;

    socket.on(eventName, callback);

    return () => {
      socket.off(eventName, callback);
    };
  }, [socket, eventName, callback]);
};
