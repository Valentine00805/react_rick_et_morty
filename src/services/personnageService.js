import { API_URL } from "../api.js"
export async function getPersonnages(page, name, status) {
    const url = `${API_URL}/character?page=${page}&name=${name}&status=${status}`
    const reponse = await fetch(url)

    if (reponse.status === 404) {
        return { results: [], info: { pages: 0 } };
    }
    if (!reponse.ok){
        throw new Error(`Le serveur a répondu ${reponse.status}`);
    }
    return await reponse.json();
} 
    
export async function getPersonnage(id) {
    const url = `${API_URL}/character/${id}`
    const reponse = await fetch(url)

    if (!reponse.ok){
        throw new Error(`Le serveur a répondu ${reponse.status}`);
    }
    return await reponse.json();
} 