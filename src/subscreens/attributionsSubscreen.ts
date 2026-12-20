import { BaseSubscreen } from "zois-core/ui";
import heartsIcon from "@/assets/game-icons/hearts.svg";

export class AttributionsSubscreen extends BaseSubscreen {
    public get name() {
        return "Attributions";
    }

    public load(): void {
        super.load();

        this.createText({
            text: "Kitnyx2 font by KitTheCat",
            x: 220,
            y: 240
        });

        this.createText({
            text: "Game icons by https://game-icons.net licensed under **CC BY 3.0**",
            x: 220,
            y: 320
        });

        this.createText({
            text: "Lucide icons by https://lucide.dev licensed under **ISC** and **MIT (for portions derived from Feather)**",
            x: 220,
            y: 400,
            width: 1600
        });

        this.createSvg({
            x: 1550,
            y: 750,
            svg: heartsIcon,
            width: 180,
            height: 180,
            fill: "var(--tmd-accent, red)",
            stroke: "var(--tmd-accent, red)"
        });

        this.createSvg({
            x: 1700,
            y: 550,
            svg: heartsIcon,
            width: 200,
            height: 200,
            fill: "var(--tmd-accent, red)",
            stroke: "var(--tmd-accent, red)"
        });

        this.createSvg({
            x: 1775,
            y: 800,
            svg: heartsIcon,
            width: 140,
            height: 140,
            fill: "var(--tmd-accent, red)",
            stroke: "var(--tmd-accent, red)"
        });
    }
}