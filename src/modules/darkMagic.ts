import type { BaseEffect } from "../spell-effects/baseEffect";
import { PurificatioEffect } from "../spell-effects/purificatioEffect";
import { SlumberCurseEffect } from "../spell-effects/slumberCurseEffect";
import { VocisAlteratioEffect } from "../spell-effects/vocisAlteratioEffect";
import luxIcon from "@/assets/game-icons/atoms/lux.svg";
import motusIcon from "@/assets/game-icons/atoms/motus.svg";
import noxIcon from "@/assets/game-icons/atoms/nox.svg";
import ratioIcon from "@/assets/game-icons/atoms/ratio.svg";
import gemitumIcon from "@/assets/game-icons/atoms/gemitum.svg";
import ignisIcon from "@/assets/game-icons/atoms/ignis.svg";
import materiaIcon from "@/assets/game-icons/atoms/materia.svg";
import beamsAuraIcon from "@/assets/game-icons/beamsAura.svg";
import cauldronIcon from "@/assets/game-icons/cauldron.svg";
import deathJuiceIcon from "@/assets/game-icons/deathJuice.svg";
import diceFireIcon from "@/assets/game-icons/diceFire.svg";
import doorIcon from "@/assets/game-icons/door.svg";
import evilBookIcon from "@/assets/game-icons/evilBook.svg";
import handcuffsIcon from "@/assets/game-icons/handcuffs.svg";
import hangingSpiderIcon from "@/assets/game-icons/hangingSpider.svg";
import hauntingIcon from "@/assets/game-icons/haunting.svg";
import heartsIcon from "@/assets/game-icons/hearts.svg";
import iceBoltIcon from "@/assets/game-icons/iceBolt.svg";
import loveInjectionIcon from "@/assets/game-icons/loveInjection.svg";
import magicPortalIcon from "@/assets/game-icons/magicPortal.svg";
import magicSwirlIcon from "@/assets/game-icons/magicSwirl.svg";
import mouthWateringIcon from "@/assets/game-icons/mouthWatering.svg";
import pawPrintIcon from "@/assets/game-icons/pawPrint.svg";
import plasticDuckIcon from "@/assets/game-icons/plasticDuck.svg";
import pumpkinMaskIcon from "@/assets/game-icons/pumpkinMask.svg";
import rearAuraIcon from "@/assets/game-icons/rearAura.svg";
import rollingEnergyIcon from "@/assets/game-icons/rollingEnergy.svg";
import spellBookIcon from "@/assets/game-icons/spellBook.svg";
import wolfTrapIcon from "@/assets/game-icons/wolfTrap.svg";
import { AnimaFurtaEffect } from "../spell-effects/animaFurtaEffect";
import { MasqueradaEffect } from "../spell-effects/masqueradaEffect";
import { NomenFraudisEffect } from "../spell-effects/nomenFraudisEffect";
import { SpatiumTransitusEffect } from "../spell-effects/spatiumTransitusEffect";
import { VisioInversioEffect } from "../spell-effects/visioInversioEffect";
import { VocisPrivatioEffect } from "../spell-effects/vocisPrivatioEffect";
import { modStorage, type ModStorage, syncStorage } from "./storage";
import { messagesManager } from "zois-core/messaging";
import { getNickname } from "zois-core";
import { hookFunction, HookPriority, patchFunction } from "zois-core/patching";
import { CastSpellMessageDto } from "@/dto/castSpellMessageDto";
import { TraditioArtiumEffect } from "@/spell-effects/traditioArtiumEffect";
import { FlammaSubmissionisEffect } from "@/spell-effects/flammaSubmissionisEffect";
import { AcceleratioVoluptatisEffect } from "@/spell-effects/acceleratioVoluptatisEffect";
import type { DeepRequired } from "@/types/utilities";


let showAnimaFurtaWaitingButton = false;
export const MAGIC_ITEMS = ["RainbowWand", "Broom", "AnimeGirlWand", "Baguette"];


export enum Atom {
    NOX = 1000,
    IGNIS = 1001,
    RATIO = 1002,
    LUX = 1003,
    GEMITUM = 1004,
    MOTUS = 1005,
    MATERIA = 1006
};

export enum Effect {
    ANIMA_FURTA = 1000,
    MASQUERADA = 1001,
    NOMEN_FRAUDIS = 1002,
    PURIFICATIO = 1003,
    SLUMBER_CURSE = 1004,
    SPATIUM_TRANSITUS = 1005,
    VISIO_INVERSION = 1006,
    VOCIS_ALTERATIO = 1007,
    VOCIS_PRIVATIO = 1008,
    TRADITIO_ARTIUM = 1009,
    FLAMMA_SUBMISSIONIS = 1010,
    ACCELERATIO_VOLUPTATIS = 1011
};

export interface Spell {
    name: string
    icon: SpellIcon
    effects: string
    data?: Record<string, Record<string, unknown>>
    createdBy: {
        name: string
        id: number
    }
}

export interface CastedSpell extends Spell {
    castedBy: {
        name: string
        id: number
    }
}

export interface AtomItem {
    name: string
    iconDataUrl: string
    iconColor: string
    description: string
};

export enum MinimumRole {
    EVERYONE = 0,
    FRIEND = 1,
    WHITELIST = 2,
    LOVER = 3,
    OWNER = 4
};

export enum CastSpellRejectionReason {
    INTERACTIONS_NOT_ALLOWED = "INTERACTIONS_NOT_ALLOWED",
    NOT_BCC_PLAYER = "NOT_BCC_PLAYER",
    EFFECTS_LIMITED = "EFFECTS_LIMITED",
    NO_EFFECTS = "NO_EFFECTS",
    SPELLS_COUNT_LIMIT = "SPELLS_COUNT_LIMIT",
    SELF_CAST_NOT_ALLOWED = "SELF_CAST_NOT_ALLOWED",
    CANT_CAST_AT_THIS_MOMENT = "CANT_CAST_AT_THIS_MOMENT"
};

export const atoms: Record<Atom, AtomItem> = {
    [Atom.NOX]: {
        name: "Nox",
        iconDataUrl: noxIcon,
        iconColor: "black",
        description: "Used in the most powerful and dangerous spells, which is why by default all these spells are limited in settings"
    },
    [Atom.IGNIS]: {
        name: "Ignis",
        iconDataUrl: ignisIcon,
        iconColor: "orange",
        description: "Used in spells for attack, self-defense, and so on"
    },
    [Atom.RATIO]: {
        name: "Ratio",
        iconDataUrl: ratioIcon,
        iconColor: "#ffd1d1",
        description: "Used in spells which change the behavior of the character and encourage the performance of any actions"
    },
    [Atom.LUX]: {
        name: "Lux",
        iconDataUrl: luxIcon,
        iconColor: "yellow",
        description: "Used in neutral safe spells, such as power-ups"
    },
    [Atom.GEMITUM]: {
        name: "Gemitum",
        iconDataUrl: gemitumIcon,
        iconColor: "red",
        description: "Used in spells which affect emotions, feelings and control arousal"
    },
    [Atom.MOTUS]: {
        name: "Motus",
        iconDataUrl: motusIcon,
        iconColor: "#d4d0ff",
        description: "Used in spells which move character or make it move"
    },
    [Atom.MATERIA]: {
        name: "Materia",
        iconDataUrl: materiaIcon,
        iconColor: "#8f59fbff",
        description: "Used in spells that change materia, that is, the space around you"
    }
};

export const spellEffects: Record<Effect, BaseEffect> = {
    [Effect.ANIMA_FURTA]: new AnimaFurtaEffect(),
    [Effect.MASQUERADA]: new MasqueradaEffect(),
    [Effect.NOMEN_FRAUDIS]: new NomenFraudisEffect(),
    [Effect.PURIFICATIO]: new PurificatioEffect(),
    [Effect.SLUMBER_CURSE]: new SlumberCurseEffect(),
    [Effect.SPATIUM_TRANSITUS]: new SpatiumTransitusEffect(),
    [Effect.VISIO_INVERSION]: new VisioInversioEffect(),
    [Effect.VOCIS_ALTERATIO]: new VocisAlteratioEffect(),
    [Effect.VOCIS_PRIVATIO]: new VocisPrivatioEffect(),
    [Effect.TRADITIO_ARTIUM]: new TraditioArtiumEffect(),
    [Effect.FLAMMA_SUBMISSIONIS]: new FlammaSubmissionisEffect(),
    [Effect.ACCELERATIO_VOLUPTATIS]: new AcceleratioVoluptatisEffect()
};

export enum SpellIcon {
    BEAMS_AURA = "BeamsAura",
    CAULDRON = "Cauldron",
    DEATH_JUICE = "DeathJuice",
    DICE_FIRE = "DiceFire",
    DOOR = "Door",
    EVIL_BOOK = "EvilBook",
    HANDCUFFS = "Handcuffs",
    HANGING_SPIDER = "HangingSpider",
    HAUNTING = "Haunting",
    HEARTS = "Hearts",
    ICE_BOLT = "IceBolt",
    LOVE_INJECTION = "LoveInjection",
    MAGIC_PORTAL = "MagicPortal",
    MAGIC_SWIRL = "MagicSwirl",
    MOUTH_WATERING = "MouthWatering",
    PAW_PRINT = "PawPrint",
    PLASTIC_DUCK = "PlasticDuck",
    PUMPKIN_MASK = "PumpkinMask",
    REAR_AURA = "RearAura",
    ROLLING_ENERGY = "RollingEnergy",
    SPELL_BOOK = "SpellBool",
    WOLF_TRAP = "WolfTrap"
};

const spellIcons: {
    name: SpellIcon
    dataurl: string
}[] = [
        {
            name: SpellIcon.BEAMS_AURA,
            dataurl: beamsAuraIcon,
        },
        {
            name: SpellIcon.CAULDRON,
            dataurl: cauldronIcon
        },
        {
            name: SpellIcon.DEATH_JUICE,
            dataurl: deathJuiceIcon
        },
        {
            name: SpellIcon.DICE_FIRE,
            dataurl: diceFireIcon
        },
        {
            name: SpellIcon.DOOR,
            dataurl: doorIcon
        },
        {
            name: SpellIcon.EVIL_BOOK,
            dataurl: evilBookIcon
        },
        {
            name: SpellIcon.HANDCUFFS,
            dataurl: handcuffsIcon
        },
        {
            name: SpellIcon.HANGING_SPIDER,
            dataurl: hangingSpiderIcon
        },
        {
            name: SpellIcon.HAUNTING,
            dataurl: hauntingIcon
        },
        {
            name: SpellIcon.HEARTS,
            dataurl: heartsIcon
        },
        {
            name: SpellIcon.ICE_BOLT,
            dataurl: iceBoltIcon
        },
        {
            name: SpellIcon.LOVE_INJECTION,
            dataurl: loveInjectionIcon
        },
        {
            name: SpellIcon.MAGIC_PORTAL,
            dataurl: magicPortalIcon
        },
        {
            name: SpellIcon.MAGIC_SWIRL,
            dataurl: magicSwirlIcon
        },
        {
            name: SpellIcon.MOUTH_WATERING,
            dataurl: mouthWateringIcon
        },
        {
            name: SpellIcon.PAW_PRINT,
            dataurl: pawPrintIcon
        },
        {
            name: SpellIcon.PLASTIC_DUCK,
            dataurl: plasticDuckIcon
        },
        {
            name: SpellIcon.PUMPKIN_MASK,
            dataurl: pumpkinMaskIcon
        },
        {
            name: SpellIcon.REAR_AURA,
            dataurl: rearAuraIcon
        },
        {
            name: SpellIcon.ROLLING_ENERGY,
            dataurl: rollingEnergyIcon
        },
        {
            name: SpellIcon.SPELL_BOOK,
            dataurl: spellBookIcon
        },
        {
            name: SpellIcon.WOLF_TRAP,
            dataurl: wolfTrapIcon
        }
    ];

export function getSpellIcon(name: SpellIcon) {
    return spellIcons.find((s) => s.name === name);
}

export function getSpellIcons() {
    return spellIcons;
}

export function getSpellEffect(effectId: Effect) {
    return spellEffects[effectId];
}

export function getSpellEffects() {
    return spellEffects;
}

export function isMagicItem(item: Item): boolean {
    if (!item) return false;
    return MAGIC_ITEMS.includes(item?.Asset?.Name);
}

export function allowSpellCast(
    sourceCharacter: Character,
    targetCharacter: Character,
    spell: Spell
): {
    result: false
    reason: CastSpellRejectionReason
} | {
    result: true
} {
    if (!ServerChatRoomGetAllowItem(sourceCharacter, targetCharacter)) {
        return {
            result: false,
            reason: CastSpellRejectionReason.INTERACTIONS_NOT_ALLOWED
        };
    }
    if (
        (!sourceCharacter.IsPlayer() && !sourceCharacter.BCC) ||
        (!targetCharacter.IsPlayer() && !targetCharacter.BCC)
    ) return { result: false, reason: CastSpellRejectionReason.NOT_BCC_PLAYER };
    if (spell.effects.length === 0) return { result: false, reason: CastSpellRejectionReason.NO_EFFECTS };
    const storage = targetCharacter.IsPlayer() ? modStorage : targetCharacter.BCC!;
    if ((storage.darkMagic?.state?.spells ?? []).length >= 10 && !isSpellInstant(spell)) {
        return {
            result: false,
            reason: CastSpellRejectionReason.SPELLS_COUNT_LIMIT
        };
    }
    for (const effectChar of spell.effects.split("")) {
        const effect = getSpellEffect(effectChar.charCodeAt(0));
        const canCast = effect.canCast(sourceCharacter, targetCharacter);
        if (canCast.result === false) {
            return canCast;
        }
    }
    return { result: true };
}

export function shouldSpellBounceBack(spell: Spell | unknown, castedBy: Character, target: Character): boolean {
    if (castedBy.MemberNumber === target.MemberNumber) return false;
    const casterSettings = castedBy.IsPlayer() ? modStorage : castedBy.BCC;
    const targetSettings = target.IsPlayer() ? modStorage : target.BCC;
    // @ts-expect-error
    const _isSpellBeneficial = spell.Name ? isLSCGSpellBeneficial(spell) : isSpellBeneficial(spell as Spell);
    if (_isSpellBeneficial) return false;
    return !(
        (
            casterSettings?.chaosAura?.enabled &&
            casterSettings?.chaosAura?.triggers?.magicCast &&
            !casterSettings?.chaosAura?.whiteList?.includes(target.MemberNumber ?? -1)
        ) ||
        (
            !targetSettings?.chaosAura?.enabled ||
            !targetSettings.chaosAura?.retribution ||
            !targetSettings?.chaosAura?.triggers?.magicCast ||
            targetSettings?.chaosAura?.whiteList?.includes(castedBy.MemberNumber ?? -1)
        )
    );
}

export function isSpellInstant(spell: Spell): boolean {
    return spell.effects.split("").every((c) => spellEffects[c.charCodeAt(0) as Effect].isInstant);
}

export function isSpellBeneficial(spell: Spell): boolean {
    return spell.effects.split("").every((c) => spellEffects[c.charCodeAt(0) as Effect].isBeneficial);
}

export function isLSCGSpellBeneficial(spell: unknown): boolean {
    // @ts-expect-error
    const lscgMagicModule = window.LSCG?.getModule("MagicModule");
    return lscgMagicModule?.SpellIsBeneficial?.(spell);
}

export function generateSpellName(name: string, spellList: Spell[], attempt: number = 1): string {
    let search: string;
    if (attempt === 1) search = name;
    else search = `${name} (${attempt - 1})`;
    if (spellList.find((s) => s.name === search)) {
        return generateSpellName(name, spellList, attempt + 1);
    }
    return search;
}

export function addDefaultParametersIfNeeds(spell: Spell): void {
    spell.data ??= {};
    for (const effectChar of spell.effects.split("")) {
        spell.data[effectChar] ??= {}
        const effect = getSpellEffect(effectChar.charCodeAt(0));
        for (const parameter of effect.parameters) {
            if (parameter.type === "boolean") spell.data[effectChar][parameter.name] ??= false;
            if (parameter.type === "choice" && typeof parameter.options !== "function") spell.data[effectChar][parameter.name] ??= parameter.options[0].name;
        }
    }
}

export function processSpell(castedBy: Character, spell: Spell) {
    spell = JSON.parse(JSON.stringify(spell));
    if (
        modStorage.chaosAura?.enabled &&
        modStorage.chaosAura?.triggers?.magicCast &&
        !modStorage.chaosAura?.whiteList?.includes(castedBy.MemberNumber ?? -1) &&
        spell.effects.split("").some((c) => getSpellEffect(c.charCodeAt(0))?.isBeneficial === false)
    ) {
        modStorage.chaosAura.triggersCount ??= 0;
        modStorage.chaosAura.triggersCount++;
        messagesManager.sendAction(`Some kind of dark aura neutralized the "${spell.name}" spell before it hit ${CharacterNickname(Player)}`);
        return;
    }
    spell.name = generateSpellName(spell.name.trim(), modStorage.darkMagic?.state?.spells ?? []);
    addDefaultParametersIfNeeds(spell);
    if (!isSpellInstant(spell)) {
        modStorage.darkMagic ??= {};
        modStorage.darkMagic.state ??= {};
        modStorage.darkMagic.state.spells ??= [];
        modStorage.darkMagic.state.spells.push({
            name: spell.name,
            icon: spell.icon,
            effects: spell.effects.split("").filter((c) => !spellEffects[c.charCodeAt(0) as Effect].isInstant).join(""),
            data: JSON.parse(JSON.stringify(spell.data ?? {})),
            createdBy: spell.createdBy,
            castedBy: {
                name: CharacterNickname(castedBy),
                id: castedBy.MemberNumber ?? -1
            }
        });
    }
    for (const c of spell.effects) {
        const effect: BaseEffect = spellEffects[c.charCodeAt(0) as Effect];
        effect.trigger({
            sourceCharacter: castedBy,
            data: JSON.parse(JSON.stringify(spell.data?.[c] ?? {})),
            spellName: spell.name,
            init: true
        });
    }
    syncStorage();
    messagesManager.sendAction(`Effects of "${spell.name}" spell was applied to ${getNickname(Player)}`);
}

export function castSpell(target: Character, spell: Spell) {
    messagesManager.sendAction(`${getNickname(Player)} casts "${spell.name}" spell on ${getNickname(target)}`);
    if (target.IsPlayer()) {
        processSpell(target, spell);
    } else {
        if (shouldSpellBounceBack(spell, Player, target)) {
            setTimeout(() => {
                messagesManager.sendAction(`"${spell.name}" spell bounces off of ${CharacterNickname(target)} and hits ${CharacterNickname(Player)}`);
                processSpell(Player, spell);
            }, 1000);
        } else {
            messagesManager.sendPacket("castSpell", { spell }, target.MemberNumber);
        }
    }
}

export async function loadDarkMagic(): Promise<void> {
    for (const spell of modStorage.darkMagic?.state?.spells ?? []) {
        for (const c of spell.effects) {
            const effect = spellEffects[c.charCodeAt(0) as Effect];
            effect.trigger({
                sourceCharacter: Player,
                data: spell.data?.[c] ?? {},
                spellName: spell.name,
                init: false
            });
        }
    }

    messagesManager.onPacket("castSpell", CastSpellMessageDto, (data: CastSpellMessageDto, sender) => {
        const allow = allowSpellCast(sender, Player, data.spell);
        if (allow.result) processSpell(sender, data.spell);
    });

    hookFunction("ChatRoomToggleKneel", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        if (controllableCharacter.CanChangeToPose(controllableCharacter.IsKneeling() ? "BaseLower" : "Kneel")) {
            PoseSetActive(
                controllableCharacter,
                controllableCharacter.IsKneeling() ? "BaseLower" : "Kneel"
            );
            return messagesManager.sendPacket("animaFurtaCommand", {
                name: "toggleKneel"
            }, controllableCharacter.MemberNumber);
        }
        return next(args);
    });

    hookFunction("ChatRoomSendChat", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        messagesManager.sendPacket("animaFurtaCommand", {
            name: "sendMessage",
            message: (document.getElementById("InputChat") as HTMLTextAreaElement).value
        }, controllableCharacter.MemberNumber);
        (document.getElementById("InputChat") as HTMLTextAreaElement).value = "";
    });

    hookFunction("ChatRoomAllowItem", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        const data: ServerChatRoomAllowItemResponse = args[0];
        if (
            typeof data === "object" &&
            typeof data.MemberNumber === "number" &&
            typeof data.AllowItem === "boolean"
        ) {
            if (
                CurrentCharacter != null &&
                CurrentCharacter.MemberNumber === data.MemberNumber
            ) {
                data.AllowItem = ServerChatRoomGetAllowItem(controllableCharacter, CurrentCharacter);
                CurrentCharacter.AllowItem = data.AllowItem;
                CharacterSetCurrent(CurrentCharacter);
            }
        }
    });

    hookFunction("DialogCanUnlock", HookPriority.OBSERVE, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        const [target, item] = args;
        const lock = InventoryGetLock(item);
        if (!controllableCharacter.CanInteract()) return false;
        if (lock?.Asset.Name === "ExclusivePadlock") return controllableCharacter.MemberNumber !== target.MemberNumber;
        if (lock?.Asset.ExclusiveUnlock) {
            const allowedMembers = CommonConvertStringToArray(item.Property?.MemberNumberListKeys ?? "");
            if (item.Property?.MemberNumberListKeys != null) return allowedMembers.includes(controllableCharacter.MemberNumber ?? -1);
            if (item.Property?.LockMemberNumber === controllableCharacter.MemberNumber) return true;
        }
        if (lock?.Asset.OwnerOnly && target.IsOwnedByMemberNumber(controllableCharacter.MemberNumber ?? -1)) return true;
        if (lock?.Asset.LoverOnly && target.IsLoverOfMemberNumber(controllableCharacter.MemberNumber ?? -1)) return true;
        if (lock?.Asset.FamilyOnly && target.IsInFamilyOfMemberNumber(controllableCharacter.MemberNumber ?? -1)) return true;
        return false;
    });

    hookFunction("InventoryLock", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        args[3] = controllableCharacter.MemberNumber?.toString();
        return next(args);
    });

    hookFunction("Player.CanChangeOwnClothes", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        if ((getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter()) return false;
        return next(args);
    });

    hookFunction("Player.IsDeaf", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (controllableCharacter) {
            return controllableCharacter.IsDeaf();
        }
        return next(args);
    });

    hookFunction("Player.IsBlind", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (controllableCharacter) return controllableCharacter.IsBlind();
        return next(args);
    });

    hookFunction("Player.GetDeafLevel", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (controllableCharacter) return controllableCharacter.GetDeafLevel();
        return next(args);
    });

    hookFunction("Player.GetBlindLevel", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (controllableCharacter) return controllableCharacter.GetBlindLevel();
        return next(args);
    });

    hookFunction("Player.HasTints", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const effect = getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect;
        const controllableCharacter = effect.getControllableCharacter();
        if (controllableCharacter || effect.isActive) return true;
        return next(args);
    });

    hookFunction("Player.GetTints", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const effect = getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect;
        const controllableCharacter = effect.getControllableCharacter();
        if (controllableCharacter || effect.isActive) return [{ r: 0, g: 0, b: 100, a: 0.5 }];
        return next(args);
    });

    //@ts-expect-error
    window.getControllableC = () => (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
    patchFunction(
        "DrawCharacter",
        {
            "if (!C.IsPlayer() && !OverrideDark && (Player.IsBlind() || Player.HasTints())) {":
                `if (((getControllableC() && C.MemberNumber !== getControllableC().MemberNumber) || (!getControllableC() && !C.IsPlayer())) && !OverrideDark && (Player.IsBlind() || Player.HasTints())) {`
        }
    );

    hookFunction("PoseCanChangeUnaidedStatus", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        if (!args[0].IsPlayer()) return next(args);
        args[0] = controllableCharacter;
        return next(args);
    });

    hookFunction("Player.CanInteract", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        return controllableCharacter.CanInteract();
    });

    hookFunction("DialogInventoryAdd", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        const [C, item, isWorn, sortOrder] = args;
        const asset = item.Asset;
        if (asset.FamilyOnly && !controllableCharacter.IsInFamilyOfMemberNumber(C.MemberNumber ?? -1)) return;
        if (asset.LoverOnly && !controllableCharacter.IsLoverOfCharacter(C)) return;
        if (asset.OwnerOnly && !C.IsOwnedByCharacter(controllableCharacter)) return;
        const inventoryItem = DialogInventoryCreateItem(C, item, isWorn, sortOrder);
        if (item.Craft != null) {
            inventoryItem.Craft = item.Craft;
            if (inventoryItem.SortOrder.charAt(0) === DialogSortOrder.Usable.toString()) inventoryItem.SortOrder = DialogSortOrder.PlayerFavoriteUsable.toString() + item.Asset.Description;
            if (inventoryItem.SortOrder.charAt(0) === DialogSortOrder.Unusable.toString()) inventoryItem.SortOrder = DialogSortOrder.PlayerFavoriteUnusable.toString() + item.Asset.Description;
        }
        DialogInventory.push(inventoryItem);
    });

    hookFunction("ChatRoomOpenWardrobeScreen", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        if (controllableCharacter?.CanInteract()) {
            const module = CurrentModule;
            const screen = CurrentScreen;
            const inChatRoom = ServerPlayerIsInChatRoom();
            if (inChatRoom) {
                ChatRoomHideElements();
                ChatRoomStatusUpdate("Wardrobe");
            }
            CharacterAppearanceLoadCharacter(controllableCharacter, (ready) => {
                // @ts-expect-error
                CommonSetScreen(module, screen);
                if (inChatRoom) {
                    ChatRoomShowElements();
                    ChatRoomStatusUpdate(null);
                    if (ready) {
                        messagesManager.sendPacket("animaFurtaCommand", {
                            name: "changeAppearance",
                            target: controllableCharacter.MemberNumber,
                            appearance: ServerAppearanceBundle(controllableCharacter.Appearance)
                        }, controllableCharacter.MemberNumber);
                    }
                }
            });
            return;
        }
        return next(args);
    });

    hookFunction("ChatRoomOpenInformationScreen", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        ChatRoomHideElements();
        ChatRoomStatusUpdate("Preference");
        InformationSheetLoadCharacter(controllableCharacter);
    });

    hookFunction("ChatRoomPublishAction", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        const [C, Action, PrevItem, NextItem] = args;
        if (CurrentScreen !== "ChatRoom") return false;

        const dictionary = new DictionaryBuilder()
            .sourceCharacter(controllableCharacter)
            .destinationCharacter(C)
            .targetCharacter(C);

        if (PrevItem != null) {
            dictionary.asset(PrevItem.Asset, "PrevAsset", PrevItem.Craft?.Name);
        }
        if (NextItem != null) {
            dictionary.asset(NextItem.Asset, "NextAsset", NextItem.Craft?.Name);
        }
        if (C.FocusGroup != null) {
            dictionary.focusGroup(C.FocusGroup.Name);
        }

        messagesManager.sendPacket("animaFurtaCommand", {
            name: "changeAppearance",
            appearance: ServerAppearanceBundle(C.Appearance),
            target: C.MemberNumber
        }, controllableCharacter.MemberNumber);
        messagesManager.sendPacket("animaFurtaCommand", {
            name: "publishAction",
            params: { Content: Action, Type: "Action", Dictionary: dictionary.build() }
        }, controllableCharacter.MemberNumber);
        return true;
    });

    hookFunction("ChatRoomMapViewMove", HookPriority.OVERRIDE_BEHAVIOR, async (args, next) => {
        if (showAnimaFurtaWaitingButton) return;
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (!controllableCharacter) return next(args);
        controllableCharacter.MapData!.Pos.X += ((args[0] === "West") ? -1 : 0) + ((args[0] === "East") ? 1 : 0);
        controllableCharacter.MapData!.Pos.Y += ((args[0] === "North") ? -1 : 0) + ((args[0] === "South") ? 1 : 0);
        showAnimaFurtaWaitingButton = true;
        setTimeout(() => { showAnimaFurtaWaitingButton = false; }, 1000);
        messagesManager.sendPacket("animaFurtaCommand", {
            name: "mapMove",
            pos: { x: controllableCharacter.MapData!.Pos.X, y: controllableCharacter.MapData!.Pos.Y, }
        }, controllableCharacter.MemberNumber);
    });

    hookFunction("ChatRoomViews.Map.DrawUi", HookPriority.OBSERVE, (args, next) => {
        const controllableCharacter = (getSpellEffect(Effect.ANIMA_FURTA) as AnimaFurtaEffect).getControllableCharacter();
        if (controllableCharacter && showAnimaFurtaWaitingButton) {
            DrawButton(790, 790, 200, 60, "Waiting...", "White");
        }
        return next(args);
    });

    //@ts-expect-error
    window.bccDrawGridCharacter = () => (window.getControllableC() ?? Player);
    patchFunction("ChatRoomMapViewDrawGrid", {
        "let ScreenX = (X - Player.MapData.Pos.X) * TileWidth + ChatRoomMapViewPerceptionRange * TileWidth;": "let ScreenX = (X - bccDrawGridCharacter().MapData.Pos.X) * TileWidth + ChatRoomMapViewPerceptionRange * TileWidth;",
        "let ScreenY = (Y - Player.MapData.Pos.Y) * TileHeight + ChatRoomMapViewPerceptionRange * TileWidth;": "let ScreenY = (Y - bccDrawGridCharacter().MapData.Pos.Y) * TileHeight + ChatRoomMapViewPerceptionRange * TileWidth;",
        "let MaxRange = Math.max(Math.abs(X - Player.MapData.Pos.X), Math.abs(Y - Player.MapData.Pos.Y));": "let MaxRange = Math.max(Math.abs(X - bccDrawGridCharacter().MapData.Pos.X), Math.abs(Y - bccDrawGridCharacter().MapData.Pos.Y));"
    });

    patchFunction("ChatRoomMapViewCalculatePerceptionMasks", {
        "if (ChatRoomMapViewHasSuperPowers()) {": "if (ChatRoomMapViewHasSuperPowers() || !bccDrawGridCharacter().IsPlayer()) {"
    });
}