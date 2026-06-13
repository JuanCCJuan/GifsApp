/* STYLES */
import styles from "./PreviousQuery.module.css";

/* DEPENDENCIES */
import { type JSX } from "react";

interface Props {
    query: string;
}

export const PreviousQuery = ({ query }: Props): JSX.Element => {
    return (
        <li className={ styles.query }>{ query }</li>
    );
}