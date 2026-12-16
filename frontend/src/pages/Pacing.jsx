import Comprendre from "../components/Pacing/Comprendre/Comprendre";
import Conseil from "../components/Pacing/Conseil/Conseil";
import PacingIntro from "../components/Pacing/Intro/PacingIntro";
import Outils from "../components/Pacing/Outils/Outils";
import { Routine } from "../components/Pacing/Routine/Routine";
import Webinaires from "../components/Pacing/Webinaires/Webinaires";

export function Pacing(){
    return (
        <>
            <PacingIntro />
            <Comprendre />
            <Webinaires />
            <Outils/>
            <Routine />
            <Conseil/>
        </>
    )
}