import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import styles from "./LienExplicite.module.css"

export function LienExplicite({to, href, pdf=false, variant, children}){

    const classes = `${styles.lienFleche} ${styles[variant]}`;

    if (href){
        return (
            <a href={href} className={classes}>
                {children}
            </a>
        )
    }

    return (
        <Link to={to} className={`${styles.lienFleche} ${styles[variant]}`}>
            <span>{children}</span>
            <ArrowRight size={16}/>
        </Link>
    )
    
}