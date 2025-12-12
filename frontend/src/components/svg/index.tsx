export const SuccessIcon = ({ width = "20", height = "20" }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 66 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ cursor: "pointer" }}
    >
      <path
        d="M33 0C14.817 0 0 14.817 0 33C0 51.183 14.817 66 33 66C51.183 66 66 51.183 66 33C66 14.817 51.183 0 33 0ZM48.543 28.7429L32.043 45.2429C31.383 45.8699 30.558 46.2 29.7 46.2C28.842 46.2 28.017 45.8699 27.357 45.2429L17.457 35.3429C16.17 34.0559 16.17 31.9441 17.457 30.6571C18.744 29.3701 20.856 29.3701 22.143 30.6571L29.7 38.2473L43.857 24.0571C45.144 22.7701 47.256 22.7701 48.543 24.0571C49.83 25.3441 49.83 27.4559 48.543 28.7429Z"
        fill="#02BF90"
      />
    </svg>
  );
};

export const ErrorIcon = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 0C5.388 0 0 5.388 0 12C0 18.612 5.388 24 12 24C18.612 24 24 18.612 24 12C24 5.388 18.612 0 12 0ZM12 18C11.34 18 10.8 17.46 10.8 16.8C10.8 16.14 11.34 15.6 12 15.6C12.66 15.6 13.2 16.14 13.2 16.8C13.2 17.46 12.66 18 12 18ZM13.2 12C13.2 12.66 12.66 13.2 12 13.2C11.34 13.2 10.8 12.66 10.8 12V7.2C10.8 6.54 11.34 6 12 6C12.66 6 13.2 6.54 13.2 7.2V12Z"
        fill="#B11313"
      />
    </svg>
  );
};

export const CloseIcon = ({
  fillColor,
  handleClick,
}: {
  fillColor: string;
  handleClick: () => void;
}) => {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <circle cx="12.5" cy="12.5" r="12.5" fill={fillColor} />
      <path
        d="M17.4309 7.56641L7.5625 17.4348"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.56908 7.56641L17.4375 17.4348"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
