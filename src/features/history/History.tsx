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
        <ul className={ `center ${styles.history}` }>
            {
                history.map(query => <PreviousQuery key={ query } query={ query } />)
            }
        </ul>
    );
}