/* STYLES */
import styles from "./GifsGrid.module.css";

/* DEPENDENCIES */
import { type JSX } from "react";
import { type GifContent } from "../../interfaces/GifContent";

/* COMPONENTS */
import { Loading, Error, Gif } from "./components";

interface Props {
    isError: boolean;
    isLoading: boolean;
    gifs: GifContent[] | null;
}

export const GifsGrid = ({ gifs, isError, isLoading }: Props): JSX.Element => {
    if(isLoading) return <Loading />
    if(isError) return <Error />

    return (
        <ul className={ styles.grid }>
            { gifs?.map(gif => <Gif key={ gif.id } { ...gif } />) }
        </ul>
    );
}