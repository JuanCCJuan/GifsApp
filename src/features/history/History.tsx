/* STYLES */
import styles from "./History.module.css";

/* DEPENDENCIES */
import { type JSX } from "react";

/* COMPONENTS */
import { PreviousQuery } from "./components/PreviousQuery";

interface Props {
    history: string[];
}

export const History = ({ history }: Props): JSX.Element => {
    return (
        <div className={ `center ${styles.history}` }>
            <h3 className={ styles.history__title }>Búsquedas previas</h3>

            <ul className={ `center ${styles.history__list}` }>
                {
                    history.map(query => <PreviousQuery key={ query } query={ query } />)
                }
            </ul>
        </div>
    );
}