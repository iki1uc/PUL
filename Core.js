export function PUL_CORE(hub){
    return {
        pulse: hub.pulse,
        level: hub.pulse % 100,
        mode: hub.pulse < 250 ? "soft" : "hard"
    };
}
