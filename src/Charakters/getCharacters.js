export const getCharacters = async () => {
    try {
        const res = await fetch("https://rickandmortyapi.com/api/character")
        const data = await res.json()
        return data;
        
    }catch (error) {
        console.log(error);
        return[]
    }
}