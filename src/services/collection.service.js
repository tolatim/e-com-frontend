import api from "../api/axios";

export const getCollections = async () => {
    const {ref} = await api.get('/collections');
    return ref.data
}