import { Download } from "lucide-react";
import Bouton from "../../common/Bouton";
import { Carte } from "../../common/Carte/Carte";
import { LienExplicite } from "../../common/LienExplicite/LienExplicite";

import styles from "./Routine.module.css";

const URL_BLOG = "http://blog.asso-sfc.fr";

const etapes =[
    {
        num: 1,
        titre:"Observer",
        texte:"Noter pendant quelques semaines vos activités, vos repos et vos symptômes.",
        fiche:`${URL_BLOG}/wp-content/uploads/2021/06/ASFC-Fiche1-explicative-agenda-routine-1.pdf`,
        article:`${URL_BLOG}/la-routine-de-vie-un-effet-de-mode-1-3/`
    },
    {
        num: 2,
        titre:"Premiers changements",
        texte:"Ajuster une ou deux habitudes à partir de ce que vous avez observé.",
        fiche:`${URL_BLOG}/wp-content/uploads/2021/06/ASFC-Fiche1-explicative-agenda-routine-1.pdf`,
        article:`${URL_BLOG}/la-routine-de-vie-un-effet-de-mode-1-3/`
    },
    {
        num: 3,
        titre:"Construire ma routine",
        texte:"Installer un rythme régulier, avec des pauses prévues à l’avance.",
        fiche:`${URL_BLOG}/wp-content/uploads/2021/06/ASFC-Fiche1-explicative-agenda-routine-1.pdf`,
        article:`${URL_BLOG}/la-routine-de-vie-un-effet-de-mode-1-3/`
    }
]


const agendas = [
    { 
        texte: "Agenda routine, lever 7 h (PDF)", 
        fiche: `${URL_BLOG}/wp-content/uploads/2021/06/ASFC-Agenda-routine-lever7h.pdf` 
    },
    { 
        texte: "Agenda routine, lever 10 h (PDF)", 
        fiche: `${URL_BLOG}/wp-content/uploads/2021/06/ASFC-Agenda-routine-lever10h.pdf` 
    },

]
export function Routine(){

    return (
        <section className="container section">
            <div>
                <h2>Construire sa routine de vie, en 3 étapes</h2>
                <p>Des fiches pour passer progressivement de l’observation à une routine adaptée à votre énergie.</p>
            </div>
            <ul className="grille grille-3">
                {etapes.map((etape) => {
                    return (
                        <li key={etape.num}>
                            <Carte>
                                <span className={styles.num}>{etape.num}</span>       
                                <h3>{etape.titre}</h3>
                                <p>{etape.texte}</p>
                                <div>
                                    <LienExplicite href={etape.fiche} pdf variant="collee">Télécharger la fiche {etape.numero} (PDF)</LienExplicite>
                                    <LienExplicite href={etape.article} variant="collee">Lire l'article sur le blog</LienExplicite>
                                </div>
                            </Carte>
                        </li> 
                    )       
                })}
            </ul>
                
            <div className={styles.agendas}>
                <p>Agendas à imprimer :</p>
                {agendas.map((agenda) =>{
                    return (
                        <Bouton key={agenda.fiche} href={agenda.fiche} type="secondaire">
                            <Download />
                            {agenda.texte}
                        </Bouton>
                        )
                    })}
            </div>
            
        </section>
    )
}