/* STYLES */
import styles from "./App.module.css";

/* DEPENDENCIES */
import { useState, type JSX } from "react";

/* COMPONENTS */
import { Searchbar, History } from "../features";

export const App = (): JSX.Element => {
    // Estado para el historial de busquedas
    const [history, setHistory] = useState<string[]>([]);

    return (
        <div className={ `center ${styles.app}` }>
            <header className={ styles.app__header }>
                <h1 className={ styles.header__title }>Buscador de Gifs</h1>
                <h2 className={ styles.header__subtitle }>Descubre y comparte el GIF perfecto</h2>
            </header>

            {/* Barra de busqueda */}
            <Searchbar />

            {/* Historial */}
            { (history.length > 0) && <History history={ history } /> }
        </div>
    );
}