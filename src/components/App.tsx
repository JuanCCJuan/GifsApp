/* STYLES */
import styles from "./App.module.css";

/* DEPENDENCIES */
import { type JSX, useState } from "react";
import { type GifContent } from "../interfaces/GifContent";

/* COMPONENTS */
import { Searchbar, History, GifsGrid } from "../features";

export const App = (): JSX.Element => {
    // Estado para el historial de busquedas
    const [history, setHistory] = useState<string[]>([]);

    // Estados de carga, error e informacion para los gifs
    const [isError, setIsError] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [gifs, setGifs] = useState<GifContent[] | null>(null);

    return (
        <div className={ `center ${styles.app}` }>
            <header className={ styles.app__header }>
                <h1 className={ styles.header__title }>Buscador de Gifs</h1>
                <h2 className={ styles.header__subtitle }>Descubre y comparte el GIF perfecto</h2>
            </header>

            {/* Barra de busqueda */}
            <Searchbar 
                history={ history } 
                setGifs={ setGifs } 
                setHistory={ setHistory } 
                setIsError={ setIsError } 
                setIsLoading={ setIsLoading } 
            />

            {/* Historial */}
            { (history.length > 0) && <History history={ history } /> }

            {/* Gifs */}
            <GifsGrid gifs={ gifs } isError={ isError } isLoading={ isLoading } />
        </div>
    );
}