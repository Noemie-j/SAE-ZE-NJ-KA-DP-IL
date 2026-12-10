import { Lightbulb } from "lucide-react";

import styles from "./Conseil.module.css";
export default function Conseil(){
    return (
        <section className={`container ${styles.conseil}`}>
            <div className={styles.encart}>
                <Lightbulb size={32} />
                <div>
                    <p>LE CONSEIL DE L’ASFC</p>
                    <h2>Comparez-vous à l’an dernier, pas au mois dernier.</h2>
                    <p>Les progrès sont lents et pas linéaires : une infection ou un stress peuvent faire baisser votre énergie pour un temps, et c’est normal. Profitez de ces baisses pour relire le guide et votre agenda. Avec le temps, le pacing aide à réduire les symptômes et à agrandir votre enveloppe énergétique.</p>
                </div>
            </div>
        </section>
    )
}