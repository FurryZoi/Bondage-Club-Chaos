import { ShardModule, type ShardModuleTarget } from "zois-core/shard-modules";
import type { ShardContext } from "zois-core/shards";

function shuffleString(str: string) {
    return str
        .split('')
        .sort(() => Math.random() - Math.random())
        .join('');
}

export class ShuffleTextModule extends ShardModule {
    public onMount(_context: ShardContext, target: ShardModuleTarget): void {
        const id = setInterval(() => {
            try {
                target.textContent = shuffleString(target.textContent);
            } catch {
                clearInterval(id);
            }
        }, 1000);
    }
}