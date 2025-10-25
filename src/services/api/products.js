import axios from 'axios'

async function products(URL){
    const response = await axios.get(URL)
    
    if (!response.status){
        throw new Error('Impossible de charger les articles')
        return
    }
    return response.data

}
export default products