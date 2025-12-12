import { lazy } from "react";

export const MainLayout = lazy(() => import("../pages/main-layout"));

export const CreateConsignment = lazy(
  () => import("../pages/create-consignment")
);

export const ViewConsignment = lazy(() => import("../pages/view-consignment"));
