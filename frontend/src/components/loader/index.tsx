import React from "react";
import ReactDOM from "react-dom";
import styles from "./style.module.scss";

export const Loader: React.FC = () => {
  const portalRoot = document.querySelector(".loader-portal");

  if (!portalRoot) {
    return null;
  }

  return ReactDOM.createPortal(
    <div className={styles.loaderWrapper}>
      <div className={styles.loader} />
    </div>,
    portalRoot
  );
};
