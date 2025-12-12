import Select from "react-select";
import type { Props as SelectProps, GroupBase } from "react-select";
import { forwardRef } from "react";
import type { Ref } from "react";
import cn from "classnames";
import type { StylesConfig, CSSObjectWithLabel } from "react-select";
import styles from "../styles.module.scss";

type OptionType = any;

const reactSelectStyles: StylesConfig<
  OptionType,
  false,
  GroupBase<OptionType>
> = {
  control: (provided: CSSObjectWithLabel) => ({
    ...provided,
    padding: "4px",
    color: "var(--secondary-font-color)",
    border: "1px solid var(--primary-color)",
    boxShadow: "none",
    "&:hover": {
      border: "1px solid var(--primary-color)",
    },
    borderRadius: "8px",
  }),

  placeholder: (provided: CSSObjectWithLabel) => ({
    ...provided,
    fontWeight: "400",
    fontSize: "16px",
    color: "var(--secondary-font-color)",
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),
};

interface CustomSelectProps extends SelectProps<any, false, GroupBase<any>> {
  label?: string;
  showError?: boolean;
  errorMessage?: string;
  requiredField?: boolean;
  parentClass?: string;
  labelclassName?: string;
  maxMenuHeight?: number;
}

const CustomSelect = forwardRef<any, CustomSelectProps>(
  (props, ref: Ref<any>) => {
    const {
      label,
      showError,
      errorMessage,
      maxMenuHeight = 140,
      requiredField,
      parentClass,
      labelclassName,
      ...restSelectProps
    } = props;

    return (
      <div className={cn(styles.fieldContainer, parentClass)}>
        {label?.length && (
          <label className={cn(styles.label, labelclassName)}>
            {label}
            {requiredField && <sup className={styles.requiredField}>*</sup>}
          </label>
        )}
        <Select
          ref={ref}
          styles={reactSelectStyles}
          maxMenuHeight={maxMenuHeight}
          {...restSelectProps}
        />
        {showError && <p className="errorMessage">{errorMessage}</p>}
      </div>
    );
  }
);

export default CustomSelect;
