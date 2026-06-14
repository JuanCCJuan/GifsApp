/* DEPENDENCIES */
import { useRef, useEffect } from "react";
import { fetchGifs } from "../services/fetchGifs";
import type { GifContent } from "../../../interfaces";
import { normalizeText } from "../utils/normalizeText";
import type { Dispatch, SetStateAction, InputEvent, SubmitEvent } from "react";

export const useSearch = (
    history: string[], 
    setIsError: Dispatch<SetStateAction<boolean>>, 
    setHistory: Dispatch<SetStateAction<string[]>>, 
    setIsLoading: Dispatch<SetStateAction<boolean>>, 
    setGifs: Dispatch<SetStateAction<GifContent[] | null>>, 
    setQueryCache: Dispatch<SetStateAction<Record<string, GifContent[]>>>
) => {
    // Referencia al input
    const inputRef = useRef<HTMLInputElement | null>(null);
    
    useEffect(() => {
        if(!inputRef.current) return;
        inputRef.current.value = "";
        inputRef.current.blur();
    }, [history]);

    // Maneja el enfoque del input
    const handleInputFocus = (): void => inputRef.current?.focus();

    // Maneja la escritura del input
    const handleInputChange = (event: InputEvent<HTMLInputElement>): void => {
        if(!inputRef.current) return;

        const value: string = event.currentTarget.value.trimStart().replace(/\s+/g, " ");
        inputRef.current.value = value;
    }

    // Maneja el envio del formulario
    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        // Previene comportamientos por defecto
        event.preventDefault();

        const inputValue: string = (inputRef.current?.value ?? "").trim();

        // Verifica que el valor no sea una cadena vacia
        if(!inputValue) return;
        
        // Normaliza el historial y el valor del input
        const normalizedValue: string = normalizeText(inputValue);
        const normalizedHistory: string[] = history.map(normalizeText);
        
        // Verifica que la busqueda no se encuentre en el historial
        if(normalizedHistory.includes(normalizedValue)) return;

        try {
            setIsError(false);
            setIsLoading(true);

            const gifs = await fetchGifs(inputValue);

            setGifs(gifs);
            setHistory(prev => [inputValue, ...prev].slice(0, 5));
            setQueryCache(prev => ({ ...prev, [normalizedValue]: gifs }));
        } catch {
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }
    return {
        inputRef, 
        handleSubmit, 
        handleInputFocus, 
        handleInputChange, 
    };
}