/* STYLES */
import styles from "./Searchbar.module.css";

/* DEPENDENCIES */
import { type JSX, useRef } from "react";

/* ICONS */
import searchIcon from "/assets/search.svg";

export const Searchbar = (): JSX.Element => {
    // Referencia al input
    const inputRef = useRef<HTMLInputElement | null>(null);

    const handleInputFocus = (): void => inputRef.current?.focus();

    return (
        <form id="searchbar" className={ `center ${styles.searchbar}` }>
            <div className={ `center ${styles.searchbar__field}` } onClick={ handleInputFocus }>
                <input 
                    type="text" 
                    ref={ inputRef } 
                    id="field__input" 
                    autoComplete="off" 
                    placeholder="Buscar gif" 
                    className={ styles.field__input } 
                />

                <img 
                    alt="Search" 
                    loading="lazy" 
                    src={ searchIcon } 
                    className={ styles.field__icon } 
                    onClick={ e => e.stopPropagation() } 
                />
            </div>

            <button className={ styles.searchbar__button } type="submit">Buscar</button>
        </form>
    );
}