import Conseil from "../components/Pacing/Conseil/Conseil";
import PacingIntro from "../components/Pacing/Intro/PacingIntro";
import Outils from "../components/Pacing/Outils/Outils";
import PlusLoin from "../components/Pacing/PlusLoin/PlusLoin";
import { Routine } from "../components/Pacing/Routine/Routine";

export function Pacing(){
    return (
        <>
            <PacingIntro />
            <Outils/>
            <Routine />
            <Conseil/>
            <PlusLoin />
        </>
    )
}