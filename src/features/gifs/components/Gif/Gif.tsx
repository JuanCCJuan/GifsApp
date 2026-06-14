/* STYLES */
import styles from "./Gif.module.css";

/* DEPENDENCIES */
import { type JSX } from "react";
import { type GifContent } from "../../../../interfaces/GifContent";

export const Gif = ({ url, size, title, width, height }: GifContent): JSX.Element => {
    return (
        <li className={ `center ${styles.gif}` }>
            <div className={ `center ${styles.gif__image}` }>
                <img className={ `image ${styles.image__source}` } src={ url } alt={ title } loading="lazy" />
            </div>

            <div className={ styles.gif__info }>
                <h4 className={ styles.info__title }>{ title }</h4>
                <p className={ styles.info__size }>{ `${width}x${height} (${size} kB)` }</p>
            </div>
        </li>
    );
}