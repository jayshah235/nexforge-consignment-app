import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react"; // type-only import
import { Link } from "react-router";
import cn from "classnames";
import styles from "./style.module.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  isLoading?: boolean;
  link?: string;
  linkClassname?: string;
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const { label, link, linkClassname, className, ...restButtonProps } = props;

  const ButtonRef = () => (
    <button
      ref={ref}
      className={cn(styles.btnContainer, className)}
      {...restButtonProps}
    >
      {label}
    </button>
  );

  return link ? (
    <Link to={link} className={cn(styles.link, linkClassname)}>
      <ButtonRef />
    </Link>
  ) : (
    <ButtonRef />
  );
});

export default Button;
