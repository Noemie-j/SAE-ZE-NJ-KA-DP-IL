import { Carte } from "../../common/Carte/Carte";
import { LienExplicite } from "../../common/LienExplicite/LienExplicite";

const URL_BLOG = "http://blog.asso-sfc.fr";

const outils = [
  {
    page: "Complément page 7",
    titre: "Échelle de capacité et de sévérité",
    texte: "S'auto-évaluer sur les plans cognitif et physique, et mesurer la sévérité de ses symptômes. Conçue par Jodi Basset (HFME), traduite par l'ASFC.",
    pdf: "https://www.asso-sfc.org/documents/100-Voir-les-echelles-.pdf",
    lienPdf: "Télécharger l'échelle (PDF)",
  },
  {
    page: "Pages 16-17",
    titre: "La boussole de mon énergie",
    texte: "Repérer ce qui recharge et ce qui épuise son énergie.",
    pdf: `${URL_BLOG}/wp-content/uploads/2021/01/GuidePacingASFC-p17-boussole-energie.pdf`,
    lienPdf: "Télécharger la boussole (PDF)",
    article: `${URL_BLOG}/la-boussole-de-lenergie/`,
    lienArticle: "Lire le tutoriel sur le blog",
  },
  {
    page: "Page 20",
    titre: "Je gère mes périodes d'activité",
    texte: "Alterner activité et repos avant l'épuisement.",
    article: `${URL_BLOG}/genese-du-guide-pacing-veronique-temoigne/`,
    lienArticle: "Lire le témoignage sur le blog",
  },
  {
    page: "Page 23",
    titre: "Faire des choix",
    texte: "Décider quelles activités garder, alléger ou déléguer.",
    pdf: `${URL_BLOG}/wp-content/uploads/2021/03/GuidePacingASFC-p23-fairedeschoix.pdf`,
    lienPdf: "Télécharger la fiche (PDF)",
    article: `${URL_BLOG}/faites-vos-choix/`,
    lienArticle: "Lire l'article sur le blog",
  },
  {
    page: "Pages 28-29",
    titre: "Mon agenda de l'énergie",
    texte: "Noter ses activités et ses symptômes pour suivre son évolution.",
    pdf: `${URL_BLOG}/wp-content/uploads/2021/01/GuidePacingASFC-agenda-energie.pdf`,
    lienPdf: "Télécharger l'agenda (PDF)",
    article: `${URL_BLOG}/mon-agenda-de-lenergie/`,
    lienArticle: "Lire l'article sur le blog",
  },
];

export default function Outils(){
    return (
        <section className="container section">
            <div>
                <h2>Les outils du guide, à imprimer</h2>
                <p>Chaque fiche complète une page du guide. Les PDF s’impriment en une page ; les articles du blog expliquent comment s’en servir.</p>
            </div>


            <ul className="grille grille-3">
                {outils.map((outil) => (
                    <li key={outil.titre}>
                        <Carte>
                            <p>{outil.page}</p>
                            <h3>{outil.titre}</h3>
                            <p>{outil.texte}</p>
                            
                            <div>
                                {outil.pdf && (<LienExplicite href={outil.pdf} pdf variant="collee">{outil.lienPdf}</LienExplicite>)}
                                {outil.article && (<LienExplicite href={outil.lienArticle} variant="collee">{outil.lienArticle}</LienExplicite>)}
                            </div>
                             </Carte>
                    </li>
                ))}
            </ul>
        </section>
    )
}