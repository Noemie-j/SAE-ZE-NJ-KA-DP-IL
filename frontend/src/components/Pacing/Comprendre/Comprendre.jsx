import { LienExplicite } from "../../common/LienExplicite/LienExplicite";

import styles from "./Comprendre.module.css";
export default function Comprendre() {

    return (
        <section className={`container section ${styles.comprendre}`}>
            <figure className={styles.video}>

                <div className={styles.cadre}>
                    <iframe src="https://www.youtube-nocookie.com/embed/fNUyp6UICF8" loading="lazy" allowFullScreen></iframe>
                </div>
                <figcaption>Vidéo : le pacing, de quoi s’agit-il ?</figcaption>
            </figure>
            
            <div className={styles.texte}>
                <p>POURQUOI LE PACING</p>
                <h2>Comprendre le pacing</h2>
                <p>Le pacing aide à stabiliser la maladie et à réduire les malaises post-effort. Il est cité dans le VIDAL pour le Covid long.</p>
                
                <div>
                    <LienExplicite 
                        href="https://www.asso-sfc.org/documents/100-Description-et-gestion-du-malaise-post-effort.pdf" 
                        pdf 
                        variant="collee">
                            Lire la fiche sur le malaise post-effort (PDF)
                    </LienExplicite>
                
                    <LienExplicite 
                        href="https://www.vidal.fr/maladies/voies-respiratoires/covid-long/traitement.html"
                        variant="collee">
                        Voir la fiche VIDAL sur le pacing 
                    </LienExplicite>
                </div>
                
            </div>
        </section>
    )
}
