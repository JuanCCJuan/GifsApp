export const normalizeText = (text: string): string => {
    if(!text) {
        throw new Error("El valor de la cadena de texto a verificar es invalido");
    }

    return text.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}