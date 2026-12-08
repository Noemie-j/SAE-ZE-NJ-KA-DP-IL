import { Newspaper, Users } from "lucide-react";
import { Carte } from "../../common/Carte/Carte";
import { LienExplicite } from "../../common/LienExplicite/LienExplicite";

import styles from "./PlusLoin.module.css";

export default function PlusLoin(){
    return (
        <aside className={`container ${styles.plusLoin}`}>
            <h2>Pour aller plus loin</h2>
            <ul className="grille grille-2">
                <li>
                    <Carte>
                        <h3>
                            <Newspaper />
                            Le blog pacing de l’ASFC
                        </h3>

                        <p>Tutoriels, témoignages et explications détaillées pour chaque outil.</p>
                        <LienExplicite href="http://blog.asso-sfc.fr" variant="colle">Ouvrir le blog</LienExplicite>
                    </Carte>
                </li>

                <li>
                    <Carte>
                        <h3>
                            <Users />
                            Le groupe Air&Go sur le pacing
                        </h3>

                        <p>Un groupe d’échange animé par une bénévole de l’ASFC.</p>
                        <LienExplicite href="https://www.facebook.com/groups/2625791651054619/?ref=share" variant="colle">Découvrir le groupe</LienExplicite>
                    </Carte>
                </li>
            </ul>
        </aside>
        
    )
}