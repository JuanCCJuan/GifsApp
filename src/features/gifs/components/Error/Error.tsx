/* STYLES */
import styles from "./Error.module.css";

/* DEPENDENCIES */
import { type JSX } from "react";

export const Error = (): JSX.Element => {
    return (
        <div className={ `center ${styles.error}` }>
            <h3 className={ styles.error__title }>Ha ocurrido un error</h3>

            <p className={ styles.error__description }>
                Por el momento no se pueden mostrar GIFS ya que ha ocurrido un error
            </p>
        </div>
    );
}