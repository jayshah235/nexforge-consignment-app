import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routesData } from "../routes";
import { Suspense } from "react";
import { InitialLoadUi } from "../components/initial-load-ui";
import { ToastMessage } from "../components/toast-messages";

const Shell = () => {
  return (
    <>
      <ToastMessage />
      <Suspense fallback={<InitialLoadUi />}>
        <RouterProvider router={createBrowserRouter(routesData)} />
      </Suspense>
    </>
  );
};

export default Shell;
