import { useLocation, useNavigate } from "react-router-dom";
import styles from "./styles.module.scss";

const list = [
  { label: "Create Consignment", path: "/" },
  { label: "View Consignment", path: "/listing" },
];

const Header = () => {
  const location = useLocation()?.pathname;
  const navigate = useNavigate();

  return (
    <header className={styles.headerContainer}>
      <ul className={styles.headerList}>
        {list.map((item) => {
          return (
            <li
              key={item.label}
              className={
                location === item.path ? styles.active : styles.inActive
              }
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </li>
          );
        })}
      </ul>
    </header>
  );
};

export default Header;
