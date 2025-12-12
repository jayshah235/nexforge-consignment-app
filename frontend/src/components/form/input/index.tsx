import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import cn from "classnames";
import styles from "../styles.module.scss";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  parentClass?: string;
  label?: string;
  requiredField?: boolean;
  inputClass?: string;
  inputContainerClass?: string;
  showError?: boolean;
  errorMessage?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    parentClass,
    label,
    requiredField,
    inputClass,
    inputContainerClass,
    showError,
    errorMessage,
    ...restInputProps
  } = props;

  return (
    <div className={cn(styles.fieldContainer, parentClass)}>
      {label && (
        <label className={styles.label}>
          {label}{" "}
          {requiredField && <sup className={styles.requiredField}>*</sup>}
        </label>
      )}
      <div className={cn(styles.inputContainer, inputContainerClass)}>
        <input
          className={cn(styles.inputField, inputClass)}
          ref={ref}
          {...restInputProps}
        />
      </div>
      {showError && <p className="errorMessage">{errorMessage}</p>}
    </div>
  );
});

export default Input;
