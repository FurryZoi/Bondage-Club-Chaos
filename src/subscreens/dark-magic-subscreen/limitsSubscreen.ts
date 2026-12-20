import { BaseSubscreen } from "zois-core/ui";
import { Ban, createElement } from "lucide";
import { Atom, MinimumRole, spellEffects } from "@/modules/darkMagic";
import { modStorage } from "@/modules/storage";
import { ClickModule, StyleModule } from "zois-core/shard-modules";

const minimumRoleNames = {
    [MinimumRole.EVERYONE]: "Everyone",
    [MinimumRole.FRIEND]: "Friend",
    [MinimumRole.WHITELIST]: "Whitelist",
    [MinimumRole.LOVER]: "Lover",
    [MinimumRole.OWNER]: "Owner",
};

export class LimitsSubscreen extends BaseSubscreen {
    public get icon(): SVGElement {
        return createElement(Ban);
    }

    public override get name() {
        return "Limits";
    }

    public override load(): void {
        super.load();

        const container = this.createFlexContainer({
            scroll: "y",
            x: 160,
            y: 240,
            width: 800,
            height: 1000 - 75 - 240,
            direction: "column",
            rowGap: 2
        });

        for (const [key, value] of Object.entries(spellEffects)) {
            const _container = this.createFlexContainer({
                parent: container,
                scroll: "none",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2
            });
            this.createText({
                parent: _container,
                text: value.name
            });
            this.createSelect({
                parent: _container,
                options: Object
                    .values(MinimumRole)
                    .slice(Object.values(MinimumRole).length / 2)
                    .map((r) => ({ name: r.toString(), text: minimumRoleNames[r] })),
                currentOption: typeof modStorage.darkMagic?.limits?.effects?.[String.fromCharCode(parseInt(key, 10))] === "number" ? modStorage.darkMagic?.limits?.effects?.[String.fromCharCode(parseInt(key, 10))].toString() : value.atoms.includes(Atom.NOX) ? MinimumRole.LOVER.toString() : MinimumRole.FRIEND.toString(),
                width: 400,
                onChange(name) {
                    modStorage.darkMagic ??= {};
                    modStorage.darkMagic.limits ??= {};
                    modStorage.darkMagic.limits.effects ??= {};
                    modStorage.darkMagic.limits.effects[String.fromCharCode(parseInt(key, 10))] = parseInt(name, 10);
                },
            });
        }

        this.createText({
            x: 1100,
            y: 240,
            width: 650,
            text: `Here you can limit the use of certain spell effects on yourself.\n**Only** users who fit the minimum role will be able to use the spell with the effect that you limited.\nDangerous effects (those containing "Nox" atom) are limited **by default**`,
            withBorder: true,
            padding: 2
        });
    }
}