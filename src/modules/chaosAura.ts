import { getNickname, getPlayer, getRandomNumber, waitFor } from "zois-core";
import { modStorage, syncStorage } from "./storage";
import { messagesManager } from "zois-core/messaging";
import { isCloth, serverAppearanceBundleToAppearance } from "zois-core/wardrobe";
import { findModByName, getLoadedMods, hookFunction, HookPriority } from "zois-core/patching";
import { isLSCGSpellBeneficial, shouldSpellBounceBack } from "./darkMagic";

const chaosAuraLastData: {
    appearance: AppearanceBundle | null
    pose: AssetPoseName[] | null
} = {
    appearance: null,
    pose: null
};

export function updateChaosAuraLastData() {
    chaosAuraLastData.appearance = ServerAppearanceBundle(
        Player.Appearance
    );
    chaosAuraLastData.pose = [...Player.ActivePose];
}

async function skyShieldAction(target: Character) {
    const appearance1 = chaosAuraLastData.appearance;
    const activePose1 = chaosAuraLastData.pose;
    if (appearance1 === null || activePose1 === null) return;
    const appearance2 = ServerAppearanceBundle(Player.Appearance);
    const activePose2 = Player.ActivePose;
    let newAppearance = [...appearance2];
    let newActivePose = [...activePose2];
    const targetStorage = target.IsPlayer() ? modStorage : target.BCC;

    const itemsFilter = (item: ItemBundle) => item.Group.startsWith("Item");
    const noItemsFilter = (item: ItemBundle) => !item.Group.startsWith("Item");

    const restraintsFilter = (item: ItemBundle) => InventoryGet(Player, item.Group)?.Asset?.IsRestraint;
    const noRestraintsFilter = (item: ItemBundle) => !InventoryGet(Player, item.Group)?.Asset?.IsRestraint;

    const clothesFilter = (item: ItemBundle) => {
        const appearanceItem = ServerBundledItemToAppearanceItem(Player.AssetFamily, item);
        return appearanceItem ? isCloth(appearanceItem) : false;
    }

    const noClothesFilter = (item: ItemBundle) => {
        const appearanceItem = ServerBundledItemToAppearanceItem(Player.AssetFamily, item);
        return appearanceItem ? !isCloth(appearanceItem) : false;
    }

    let triggered = false;
    const triggers = modStorage.chaosAura?.triggers;

    if (!modStorage.chaosAura?.whiteList?.includes(target.MemberNumber as number)) {
        if (triggers?.clothesChange) {
            if (
                JSON.stringify(
                    appearance2.filter(clothesFilter)
                ) !==
                JSON.stringify(
                    appearance1.filter(clothesFilter)
                )
            ) {
                newAppearance = newAppearance
                    .filter(noClothesFilter)
                    .concat(appearance1.filter(clothesFilter));
                triggered = true;
            }
        }
        if (triggers?.itemsChange) {
            if (modStorage.chaosAura?.ignoreItemsChangeIfNotRestraint) {
                if (
                    JSON.stringify(
                        appearance2.filter(restraintsFilter)
                    ) !==
                    JSON.stringify(
                        appearance1.filter(restraintsFilter)
                    )
                ) {
                    newAppearance = newAppearance
                        .filter(noRestraintsFilter)
                        .concat(appearance1.filter(restraintsFilter));
                    triggered = true;
                }
            } else {
                if (
                    JSON.stringify(
                        appearance2.filter(itemsFilter)
                    ) !==
                    JSON.stringify(
                        appearance1.filter(itemsFilter)
                    )
                ) {
                    newAppearance = newAppearance
                        .filter(noItemsFilter)
                        .concat(appearance1.filter(itemsFilter));
                    triggered = true;
                }
            }
        }
        if (triggers?.poseChange) {
            if (
                JSON.stringify(
                    activePose1
                ) !==
                JSON.stringify(
                    activePose2
                )
            ) {
                newActivePose = activePose1;
                triggered = true;
            }
        }

        if (triggered) {
            modStorage.chaosAura ??= {};
            modStorage.chaosAura.triggersCount ??= 0;
            modStorage.chaosAura.triggersCount++;
            syncStorage();
            for (const pose of newActivePose) {
                PoseSetActive(Player, pose);
            }
            InventoryReplaceAppearance(Player, serverAppearanceBundleToAppearance("Female3DCG", newAppearance));

            CharacterRefresh(Player);
            ChatRoomCharacterUpdate(Player);
            //FBC GLITCH FIX
            setTimeout(() => ChatRoomCharacterUpdate(Player), 500);
            messagesManager.sendAction(
                `${getNickname(target)} tried to touch ${getNickname(
                    Player
                )}, but ${getNickname(Player)} was protected by some kind of dark aura`
            );

            if (
                modStorage.chaosAura?.retribution && (
                    !targetStorage?.chaosAura?.enabled ||
                    !targetStorage?.chaosAura?.triggers?.itemsChange ||
                    targetStorage?.chaosAura?.whiteList?.includes(Player.MemberNumber)
                ) && ServerChatRoomGetAllowItem(Player, target)
            ) {
                const items1 = appearance1
                    .filter(itemsFilter)
                    .map((item) => JSON.stringify(item));
                const items2 = appearance2
                    .filter(itemsFilter)
                    .map((item) => JSON.stringify(item));
                let retributionItems: ServerItemBundle[] = [];
                items2.forEach((item) => {
                    if (!items1.includes(item)) retributionItems.push(JSON.parse(item));
                });
                retributionItems = retributionItems.filter(
                    (item) => item.Group !== "ItemHandheld"
                );

                if (retributionItems.length > 0) {
                    messagesManager.sendAction(
                        `Retribution: Used restraints are returned to ${getNickname(target)}`
                    );
                    for (const pose of newActivePose) {
                        PoseSetActive(target, pose);
                    }
                    for (const item of retributionItems) {
                        const asset = AssetGet(target.AssetFamily, item.Group, item.Name);
                        if (!asset || !InventoryAllow(target, asset)) continue;
                        InventoryWear(target, item.Name, item.Group, item.Color, item.Difficulty, Player.MemberNumber, item.Craft);
                    }
                    CharacterRefresh(target);
                    ChatRoomCharacterUpdate(target);
                }
            }
        }
    }

    chaosAuraLastData.appearance = newAppearance;
    chaosAuraLastData.pose = newActivePose;
    await waitFor(() => {
        return (
            JSON.stringify(
                ServerAppearanceBundle(
                    Player.Appearance
                )
            ) === JSON.stringify(
                newAppearance
            )
        );
    });
    return true;
}

function onPlayerAppearanceChange(target: Character) {
    if (!modStorage.chaosAura?.enabled) return;
    if (target.IsPlayer()) updateChaosAuraLastData();
    else skyShieldAction(target);
}


export function loadChaosAura(): void {
    if (modStorage.chaosAura?.enabled) updateChaosAuraLastData();

    hookFunction("ChatRoomCharacterItemUpdate", HookPriority.OBSERVE, (args, next) => {
        next(args);
        const [target] = args as [Character];
        if (target.IsPlayer()) onPlayerAppearanceChange(Player);
    });

    hookFunction("ServerSend", HookPriority.OBSERVE, (args, next) => {
        next(args);

        const [message, data] = args as [
            string,
            { Pose?: AssetPoseName[] }?
        ];

        if (message !== "ChatRoomCharacterPoseUpdate") return;

        onPlayerAppearanceChange(Player);
    });

    hookFunction("ChatRoomSyncItem", HookPriority.OBSERVE, (args, next) => {
        next(args);
        const [data] = args;
        const item = data?.Item;
        const target1 = getPlayer(data?.Source);
        const target2 = getPlayer(item?.Target);
        if (!target1 || !target2) return;
        if (target2.IsPlayer()) onPlayerAppearanceChange(target1);
    });

    hookFunction("ChatRoomSyncCharacter", HookPriority.OBSERVE, (args, next) => {
        next(args);
        const [data] = args;
        const target1 = getPlayer(data?.SourceMemberNumber);
        const target2 = getPlayer(data?.Character?.MemberNumber);
        if (!target1 || !target2) return;
        if (target2.IsPlayer()) onPlayerAppearanceChange(target1);
    });

    // We can't use ChatRoomRegisterMessageHandler here, because we need to proccess LSCG command before LSCG does it
    hookFunction("ChatRoomMessage", HookPriority.OVERRIDE_BEHAVIOR, (args, next) => {
        const data = args[0];
        if (
            !modStorage.chaosAura?.enabled ||
            !modStorage.chaosAura?.triggers?.magicCast ||
            typeof data.Sender !== "number" ||
            data.Sender === Player.MemberNumber ||
            modStorage.chaosAura?.whiteList?.includes(data.Sender) ||
            !findModByName("LSCG") ||
            Player.HasOnGhostlist(data.Sender) ||
            Player.HasOnBlacklist(data.Sender)
        ) return next(args);
        const sender = getPlayer(data.Sender);
        if (data.Content !== "LSCGMsg" || sender === null) return next(args);
        //@ts-expect-error
        const lscgMessage = data.Dictionary?.[0]?.message;
        const target = lscgMessage?.target;
        const commandName = lscgMessage?.command?.name;
        const commandArgs = lscgMessage?.command?.args;
        //@ts-expect-error
        const spell = commandArgs?.find((arg) => arg?.name === "spell")?.value;
        if (commandName !== "spell" || spell === undefined || target !== Player.MemberNumber || isLSCGSpellBeneficial(spell)) return next(args);
        modStorage.chaosAura.triggersCount ??= 0;
        modStorage.chaosAura.triggersCount++;
        syncStorage();
        const expression = `${getRandomNumber(1, 15)}${getRandomNumber(1, 2) === 1 ? '+' : '-'}${getRandomNumber(1, 5)}`;
        messagesManager.sendAction(`${CharacterNickname(Player)} [∞] successfully saves against ${CharacterNickname(sender)}'s [${expression}] ${spell.Name}.`);
        if (shouldSpellBounceBack(spell, sender, Player)) {
            messagesManager.sendAction(`"${spell.Name}" spell bounces off of ${CharacterNickname(Player)} and hits ${CharacterNickname(sender)}.`);
            // @ts-expect-error
            ServerSend("ChatRoomChat", {
                Type: "Hidden",
                Content: "LSCGMsg",
                Dictionary: [
                    {
                        message: {
                            IsLSCG: true,
                            type: "command",
                            reply: false,
                            target: data.Sender,
                            version: getLoadedMods().find((mod) => mod.name === "LSCG")!.version,
                            command: {
                                name: "spell",
                                args: [
                                    { name: "spell", value: spell }
                                ]
                            }
                        }
                    }
                ]
            });
        }
    });
}