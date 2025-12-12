import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { hideToast } from "../../store/toastSlice";
import { CloseIcon, ErrorIcon, SuccessIcon } from "../../components/svg";
import styles from "./style.module.scss";

export const ToastMessage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { message, status, visible } = useSelector(
    (state: RootState) => state.toast
  );

  const clearMessage = () => {
    dispatch(hideToast());
  };

  useEffect(() => {
    if (!visible) return;

    const timeout = setTimeout(() => {
      clearMessage();
    }, 6000);

    return () => clearTimeout(timeout);
  }, [visible]);

  if (!visible) return null;

  return (
    <section className={styles.notificationShow}>
      <div className={styles.notification}>
        <div className={styles.notificationHeader}>
          <div className={styles.title}>
            <span className={styles.image}>
              {status ? <SuccessIcon /> : <ErrorIcon />}
            </span>
            <p className={styles.message}>{message}</p>
          </div>
          <CloseIcon
            fillColor={status ? "#02BF90" : "#B11313"}
            handleClick={clearMessage}
          />
        </div>
      </div>
    </section>
  );
};
