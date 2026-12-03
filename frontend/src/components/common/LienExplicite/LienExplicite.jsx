import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router";

import styles from "./LienExplicite.module.css"

export function LienExplicite({to, href, pdf=false, variant, children}){

    const classes = `${styles.lienFleche} ${styles[variant]}`;

    const contenu = (
        <>
            {pdf && <Download />}
            <span>{children}</span>
            {!pdf && <ArrowRight />}
        </>
    ) 
    if (href){
        return (
            <a href={href} className={classes}>
                {contenu}
            </a>
        )
    }

    return (
        <Link to={to} className={`${styles.lienFleche} ${styles[variant]}`}>
            {contenu}
        </Link>
    )
    
}