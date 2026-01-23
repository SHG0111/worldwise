import { useNavigate } from "react-router-dom";
import styles from "./Button.module.css";

function ButtonBack() {
  const navigate = useNavigate();
  return (
    <div>
      <button
        className={styles.btn + " " + styles.back}
        onClick={() => {
          navigate(-1);
        }}
      >
        &larr; Back
      </button>
    </div>
  );
}

export default ButtonBack;
