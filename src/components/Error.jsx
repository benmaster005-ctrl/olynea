import { useEffect, useState } from "react"

export default function Error(){  
    
    return (
        <div>
            <p>Oups ! Impossible de récupérer les données pour le moment. <br/> 
               Vérifiez votre connexion ou réessayez dans quelques instants.
            </p>
            <button className="bg-orange-400 px-2 py-1 hover:bg-white rounded-lg hover:border-black" onClick={() => window.location.reload()}>Actualiser la page</button>
        </div>
    )
}