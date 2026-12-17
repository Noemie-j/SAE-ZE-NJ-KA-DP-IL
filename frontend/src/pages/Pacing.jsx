import Comprendre from "../components/Pacing/Comprendre/Comprendre";
import Conseil from "../components/Pacing/Conseil/Conseil";
import Etudes from "../components/Pacing/Etudes/Etudes";
import Evaluer from "../components/Pacing/Evaluer/Evaluer";
import PacingIntro from "../components/Pacing/Intro/PacingIntro";
import Outils from "../components/Pacing/Outils/Outils";
import PlusLoin from "../components/Pacing/PlusLoin/PlusLoin";
import { Routine } from "../components/Pacing/Routine/Routine";
import Webinaires from "../components/Pacing/Webinaires/Webinaires";

export function Pacing(){
    return (
        <>
            <PacingIntro />
            <Comprendre />
            <Webinaires />
            <Evaluer />
            <Etudes />
            {/* <Outils/>
            <Routine />
            <Conseil/> */}
            <PlusLoin />
        </>
    )
}