/* STYLES */
import styles from "./PreviousQuery.module.css";

/* DEPENDENCIES */
import { type JSX, type MouseEvent } from "react";

interface Props {
    query: string;
    onQueryClick: (query: string) => void;
}

export const PreviousQuery = ({ query, onQueryClick }: Props): JSX.Element => {
    const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
        event.preventDefault();
        onQueryClick(query);
    }

    return (
        <li className={ styles.query }>
            <button type="button" className={ styles.query__button } onClick={ handleClick }>
                { query }
            </button>
        </li>
    );
}