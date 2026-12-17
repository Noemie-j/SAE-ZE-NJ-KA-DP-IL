import { BookOpen, Check } from "lucide-react";
import { Carte } from "../../common/Carte/Carte";
import Bouton from "../../common/Bouton";
import { LienExplicite } from "../../common/LienExplicite/LienExplicite";

import styles from "./PacingIntro.module.css";
export default function PacingIntro(){
    return (
        <section className={`container section ${styles.intro}`}>
            <div className="intro">
                <p className="surtitre">VIVRE AU QUOTIDIEN</p>
                <h1>Le pacing : mieux vivre avec une énergie limitée.</h1>

                <p>Le pacing rassemble des outils et des stratégies pour mieux gérer son énergie quand on vit avec l’EM/SFC. Il aide à gagner en qualité de vie et à moins subir l’épuisement au quotidien.</p>
            </div>

            <Carte>
                <p className="avec-icone surtitre">
                    <BookOpen size={26}/>
                    De patients à patients
                </p>
                <h2>Le petit guide du pacing</h2>
                <p>Conçu par des malades pour les malades, pour apprendre les bases.Version papier uniquement.</p>
                <ul className={styles.guideListe}>
                    <li><Check/>Offert à tout nouvel adhérent</li>
                    <li><Check/>Ou 4€ de frais d'envoie</li>
                </ul>
                <Bouton to="/guide-pacing" type="primaire">Commander le guide(4€)</Bouton>
                <LienExplicite to="/adherer" variant="collee">Adhérer et le recevoir gratuitement</LienExplicite>
            </Carte>

        </section>
    )
    

}