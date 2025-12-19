import _ from "lodash";

export function normalizeName(input: string): string {
    return _.startCase(input.trim().toLowerCase());
}

export function toPercent(value: number): string {
    const clamped = Math.max(0, Math.min(1, value));
    return `${Math.round(clamped * 100)}%`;
}
