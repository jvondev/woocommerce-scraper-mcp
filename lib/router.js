import crypto from "node:crypto";
export class TtlResponseCache {
    maxEntries;
    defaultTtlMs;
    store = new Map();
    constructor(maxEntries = 100, defaultTtlMs = 120_000) {
        this.maxEntries = maxEntries;
        this.defaultTtlMs = defaultTtlMs;
    }
    static keyFor(toolName, args) {
        const normalized = JSON.stringify(args, Object.keys(args).sort());
        return crypto.createHash("sha1").update(`${toolName}:${normalized}`).digest("hex");
    }
    get(key) {
        const entry = this.store.get(key);
        if (!entry)
            return null;
        if (Date.now() > entry.expiresAt) {
            this.store.delete(key);
            return null;
        }
        this.store.delete(key);
        this.store.set(key, entry);
        return entry.value;
    }
    set(key, value, ttlMs = this.defaultTtlMs) {
        if (this.store.has(key))
            this.store.delete(key);
        while (this.store.size >= this.maxEntries) {
            const oldest = this.store.keys().next().value;
            if (oldest === undefined)
                break;
            this.store.delete(oldest);
        }
        this.store.set(key, { value, expiresAt: Date.now() + ttlMs });
    }
}
export class StandbyCircuitBreaker {
    failureThreshold;
    cooldownMs;
    states = new Map();
    constructor(failureThreshold = 2, cooldownMs = 60_000) {
        this.failureThreshold = failureThreshold;
        this.cooldownMs = cooldownMs;
    }
    isOpen(actorSlug) {
        const st = this.states.get(actorSlug);
        if (!st)
            return false;
        if (Date.now() > st.openUntil) {
            if (st.failures >= this.failureThreshold) {
                this.states.delete(actorSlug);
            }
            return false;
        }
        return st.failures >= this.failureThreshold;
    }
    recordSuccess(actorSlug) {
        this.states.delete(actorSlug);
    }
    recordFailure(actorSlug) {
        const prev = this.states.get(actorSlug) || { failures: 0, openUntil: 0 };
        const failures = prev.failures + 1;
        this.states.set(actorSlug, {
            failures,
            openUntil: failures >= this.failureThreshold ? Date.now() + this.cooldownMs : 0,
        });
    }
}
export function buildStandbyEndpointUrl(actorSlug, standbyToolName) {
    const [owner, actorName] = actorSlug.split("~");
    return `https://${owner}--${actorName}.apify.actor/v1/tools/${encodeURIComponent(standbyToolName)}`;
}
//# sourceMappingURL=router.js.map