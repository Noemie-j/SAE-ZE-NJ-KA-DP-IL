import { webinaires } from "../../../data/webinaires";
import { Carte } from "../../common/Carte/Carte";
import { LienExplicite } from "../../common/LienExplicite/LienExplicite";


export default function Webinaires(){
    return (
        <section className="container section">
            <div className="entete">
                <h2>Webinaires et médias</h2>
                <p>Des replays pour découvrir le pacing à votre rythme, en vidéo ou en audio.</p>
            </div>


            <ul className="grille grille-3">
                {
                    webinaires.map((webinaire) => {
                        const Icone = webinaire.icone
                        return (
                            <li key={webinaire.titre}>
                                <Carte >
                                    <p className="avec-icone">
                                        <Icone size={22} />
                                        {webinaire.categorie}
                                    </p>
                                    <h3>{webinaire.titre}</h3>
                                    <p>{webinaire.texte}</p>

                                    <div>
                                        {webinaire.liens.map((lien) => (
                                            <LienExplicite href={lien.url}>{lien.label}</LienExplicite>
                                        ))}
                                    </div>
                                </Carte>

                            </li>
                        )
                    })
                }
            </ul>
            
        </section>
    )
}