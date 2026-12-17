import { ArrowUpRight } from "lucide-react";
import { etudes } from "../../../data/etudes";

import styles from "./Etudes.module.css";
export default function Etudes(){
    return (
            <section className="container section">
            <div className="entete">
                <h2>Ce que disent les études</h2>
                <p>Publications scientifiques récentes sur les effets du pacing (en anglais).</p>
            </div>

            <ul className="liste-simple">
                {etudes.map((etude) =>(
                    <li key={etude.titre}>
                        <a href={etude.url} className={styles.etude} target="_blank" rel="noopener noreferrer">
                            <span className={styles.texte}>
                                <span className={styles.titre}>{etude.titre}</span>
                                <span className={styles.source}>{etude.source}</span>
                            </span>

                            <ArrowUpRight />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    )
    
}