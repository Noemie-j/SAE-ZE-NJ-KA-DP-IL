import { outilsEvaluation } from "../../../data/outilsEvaluation";
import { Carte } from "../../common/Carte/Carte";
import { LienExplicite } from "../../common/LienExplicite/LienExplicite";




export default function Evaluer() {
    return (
        <section className="container section">
            <div>
                <h2>S’évaluer et s’organiser</h2>
                <p>Des outils pour mesurer votre énergie et organiser vos journées.</p>
            </div>

            <ul className="grille grille-2">
                {outilsEvaluation.map((outil) => {

                    const Icone = outil.icone;

                    return (
                        <li key={outil.titre}>
                            <Carte>
                                <p className="avec-icone">
                                    <Icone />
                                    {outil.categorie}
                                </p>
                                <h3>{outil.titre}</h3>
                                <p>{outil.texte}</p>

                                <ul className="liste-simple">
                                    {outil.liens.map((lien) =>(
                                        <li key={lien.label}>
                                            <LienExplicite href={lien.url} pdf={lien.pdf} variant="collee">
                                                {lien.label}
                                            </LienExplicite>
                                        </li>
                                    ))}
                                </ul>
                                
                            </Carte>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}