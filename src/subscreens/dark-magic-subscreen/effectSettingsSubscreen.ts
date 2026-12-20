import { BaseSubscreen } from "zois-core/ui";
import { type Effect, type Spell, spellEffects } from "@/modules/darkMagic";
import { AttributesModule } from "zois-core/shard-modules";
import { SpellEditorSubscreen } from "./spellEditorSubscreen";

export class EffectSettingsSubscreen extends BaseSubscreen {
    public override get name() {
        return `${spellEffects[this.effectId].name}'s Settings`;
    }

    constructor(private readonly effectId: Effect, private spellSettings: Spell) {
        super();
        this.spellSettings = JSON.parse(JSON.stringify(this.spellSettings));
    }

    private setParameter(name: string, value: unknown): void {
        this.spellSettings.data ??= {};
        this.spellSettings.data[String.fromCharCode(this.effectId)] ??= {};
        this.spellSettings.data[String.fromCharCode(this.effectId)][name] = value;
    }

    private getParameterValue<T>(name: string): T {
        this.spellSettings.data ??= {};
        this.spellSettings.data[String.fromCharCode(this.effectId)] ??= {};
        return this.spellSettings.data[String.fromCharCode(this.effectId)][name] as T;
    }

    public override load(): void {
        super.load();

        // Should not be called, but just in case
        if (spellEffects[this.effectId].parameters.length === 0) {
            this.exit();
            return;
        }

        let y = 200;
        for (const param of spellEffects[this.effectId].parameters) {
            switch (param.type) {
                case "text": {
                    const textInput = this.createInput({
                        x: 200,
                        y,
                        value: this.getParameterValue(param.name),
                        placeholder: param.label,
                        width: 800,
                        padding: 2,
                        onChange: () => {
                            this.setParameter(param.name, textInput.value);
                        },
                    });
                    y += 100;
                    break;
                }
                case "number": {
                    const numberInput = this.createInput({
                        x: 200,
                        y,
                        value: this.getParameterValue(param.name),
                        placeholder: param.label,
                        width: 800,
                        padding: 2,
                        modules: {
                            base: [
                                new AttributesModule({
                                    type: "number"
                                })
                            ]
                        },
                        onChange: () => {
                            this.setParameter(param.name, numberInput.value);
                        },
                    });
                    y += 100;
                    break;
                }
                case "boolean":
                    this.createCheckbox({
                        text: param.label,
                        x: 200,
                        y,
                        isChecked: this.getParameterValue(param.name) ?? false,
                        onChange: () => {
                            this.setParameter(param.name, !(this.getParameterValue<boolean>(param.name) ?? false));
                        },
                    });
                    y += 100;
                    break;
                case "choice":
                    if (typeof param.options !== "function") {
                        this.createSelect({
                            x: 200,
                            y,
                            options: param.options,
                            currentOption: this.getParameterValue(param.name) ?? param.options[0].name,
                            width: 800,
                            onChange: (name) => {
                                this.setParameter(param.name, name);
                            },
                        });
                        y += 100;
                    }
                    break;
            }
        }
    }

    public override exit(): void {
        super.exit();
        this.setPreviousSubscreen();
        this.setSubscreen(
            new SpellEditorSubscreen(this.spellSettings, "Effects")
        );
    }
}