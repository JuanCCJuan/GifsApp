/* STYLES */
import styles from "./Loading.module.css";

/* DEPENDENCIES */
import { type JSX } from "react";

export const Loading = (): JSX.Element => {
    return(
        <div className={ `center ${styles.loading}` }>
            <h3 className={ styles.loading__title }>Buscando gifs...</h3>
            <div className={ styles.loading__spinner }></div>
        </div>
    );
}