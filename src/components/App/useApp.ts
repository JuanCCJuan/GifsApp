/* DEPENDENCIES */
import { useState } from "react";
import { type GifContent } from "../../interfaces/GifContent";
import { normalizeText } from "../../features/search/utils/normalizeText";

export const useApp = () => {
    // Estado para el historial de busquedas
    const [history, setHistory] = useState<string[]>([]);
    const [queryCache, setQueryCache] = useState<Record<string, GifContent[]>>({});

    // Estados de carga, error e informacion para los gifs
    const [isError, setIsError] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [gifs, setGifs] = useState<GifContent[] | null>(null);

    const handlePreviousQueryClick = (query: string): void => {
        const normalizedQuery = normalizeText(query);
        const cachedGifs = queryCache[normalizedQuery];

        if (!cachedGifs) return;

        setIsError(false);
        setIsLoading(false);
        setGifs(cachedGifs);
    }

    return {
        gifs, 
        isError, 
        history, 
        isLoading, 
        setGifs, 
        setHistory, 
        setIsError, 
        setIsLoading, 
        setQueryCache, 
        handlePreviousQueryClick, 
    };
}