/* DEPENDENCIES */
import axios from "axios";
import type { GifContent, GiphyResponse } from "../../../interfaces";

export const fetchGifs = async (query: string): Promise<GifContent[]> => {
    const response = await axios.get<GiphyResponse>("https://api.giphy.com/v1/gifs/search", {
        params: {
            q: query, 
            limit: 10, 
            offset: 0, 
            lang: "es", 
            rating: "r", 
            bundle: "messaging_non_clips", 
            api_key: import.meta.env.VITE_GIPHY_KEY, 
        }
    });

    const gifs: GifContent[] = response.data.data.map(gif => ({
        id: gif.id, 
        title: gif.title, 
        url: gif.images.original.url, 
        size: gif.images.original.size, 
        width: gif.images.original.width, 
        height: gif.images.original.height, 
    }));

    return gifs;
}