import { Link } from "react-router";
import styles from "./Footer.module.css";

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerInner}>
                    <div className={styles.colonne}>
                        <Link to="/" className={styles.logoF}>
                            asfc
                        </Link>
                        <p className={styles.description}>
                            Association Française du Syndrome de Fatigue Chronique
                        </p>
                        <p className={styles.sousTitre}>
                            Patients EM/SFC et Covid long · Depuis 1998
                        </p>
                    </div>

                    <div className={styles.colonne}>
                        <p className={styles.titre}>Nous contacter</p>
                        <a href="mailto:contact@asso-sfc.org" className={styles.lien}>
                            contact@asso-sfc.org
                        </a>
                        <p className={styles.adresse}>
                            ASFC, Maison des Associations 3 bis rue Guigonis 06300 Nice
                        </p>
                    </div>

                    <div className={styles.colonne}>
                        <p className={styles.titre}>Pour vous aider</p>
                        <ul className={styles.ul}>
                            <li>
                                <Link to="/accueil-telephonique" className={styles.lien}>
                                    Accueil téléphonique
                                </Link>
                            </li>
                            <li>
                                <Link to="/contacts-region" className={styles.lien}>
                                    Contacts en région
                                </Link>
                            </li>
                            <li>
                                <Link to="/comprendre" className={styles.lien}>
                                    Comprendre l’EM/SFC et le Covid long
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bas}>
                    <p className={styles.copyright}>
                        © 2026 ASFC · À votre rythme, aussi en ligne.
                    </p>
                    <ul className={styles.liensBas}>
                        <li>
                            <Link to="/mentions-legales" className={styles.lienBas}>
                                Mentions légales
                            </Link>
                        </li>
                        <li>
                            <Link to="/confidentialite" className={styles.lienBas}>
                                Confidentialité
                            </Link>
                        </li>
                        <li>
                            <Link to="/accessibilite" className={styles.lienBas}>
                                Accessibilité
                            </Link>
                        </li>
                        <li>
                            <a href="#top" className={styles.lienBas}>
                                Haut de page ↑
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}