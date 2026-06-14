/* STYLES */
import styles from "./Searchbar.module.css";

/* DEPENDENCIES */
import { useSearch } from "./hooks/useSearch";
import type { GifContent } from "../../interfaces";
import type { JSX, Dispatch, SetStateAction } from "react";

/* ICONS */
import searchIcon from "/assets/search.svg";

interface Props {
    history: string[];
    setIsError: Dispatch<SetStateAction<boolean>>;
    setHistory: Dispatch<SetStateAction<string[]>>;
    setIsLoading: Dispatch<SetStateAction<boolean>>;
    setGifs: Dispatch<SetStateAction<GifContent[] | null>>;
    setQueryCache: Dispatch<SetStateAction<Record<string, GifContent[]>>>;
}

export const Searchbar = ({ history, setHistory, setGifs, setIsError, setIsLoading, setQueryCache }: Props): JSX.Element => {
    const { 
        inputRef, 
        handleSubmit, 
        handleInputFocus, 
        handleInputChange 
    } = useSearch(history, setIsError, setHistory, setIsLoading, setGifs, setQueryCache);

    return (
        <form id="searchbar" className={ `center ${styles.searchbar}` } onSubmit={ handleSubmit }>
            <div className={ `center ${styles.searchbar__field}` } onClick={ handleInputFocus }>
                <input 
                    type="text" 
                    ref={ inputRef } 
                    id="field__input" 
                    autoComplete="off" 
                    placeholder="Buscar gif" 
                    onInput={ handleInputChange } 
                    className={ styles.field__input } 
                />

                <button className={ styles.field__icon } type="submit">
                    <img 
                        alt="Search" 
                        loading="lazy" 
                        src={ searchIcon } 
                        className={ styles.icon__image } 
                        onClick={ e => e.stopPropagation() } 
                    />
                </button>
            </div>

            <button className={ styles.searchbar__button } type="submit">Buscar</button>
        </form>
    );
}