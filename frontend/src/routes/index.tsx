import { ErrorBoundary } from "../components/error-boundary";
import * as LAZY from "./lazyLoadFile";

export const routesData = [
  {
    path: "*",
    element: <>page Not found</>,
  },
  {
    path: "/*",
    element: (
      <ErrorBoundary fallback="something went wrong...">
        <LAZY.MainLayout />
      </ErrorBoundary>
    ),
    children: [
      {
        path: "",
        element: (
          <ErrorBoundary fallback="something went wrong...">
            <LAZY.CreateConsignment />
          </ErrorBoundary>
        ),
      },
      {
        path: "listing",
        element: (
          <ErrorBoundary fallback="something went wrong...">
            <LAZY.ViewConsignment />
          </ErrorBoundary>
        ),
      },
    ],
  },
];
