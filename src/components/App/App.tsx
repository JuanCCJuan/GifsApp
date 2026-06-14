/* STYLES */
import styles from "./App.module.css";

/* DEPENDENCIES */
import { type JSX } from "react";
import { useApp } from "./useApp";

/* COMPONENTS */
import { Searchbar, History, GifsGrid } from "../../features";

export const App = (): JSX.Element => {
    const app = useApp();

    return (
        <div className={ `center ${styles.app}` }>
            <header className={ styles.app__header }>
                <h1 className={ styles.header__title }>Buscador de Gifs</h1>
                <h2 className={ styles.header__subtitle }>Descubre y comparte el GIF perfecto</h2>
            </header>

            {/* Barra de busqueda */}
            <Searchbar 
                history={ app.history } 
                setGifs={ app.setGifs } 
                setHistory={ app.setHistory } 
                setIsError={ app.setIsError } 
                setIsLoading={ app.setIsLoading } 
                setQueryCache={ app.setQueryCache }
            />

            {/* Historial */}
            { 
                (app.history.length > 0) && 
                <History history={ app.history } onQueryClick={ app.handlePreviousQueryClick } /> 
            }

            {/* Gifs */}
            <GifsGrid gifs={ app.gifs } isError={ app.isError } isLoading={ app.isLoading } />
        </div>
    );
}