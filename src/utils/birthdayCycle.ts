export interface BirthdayConfig {
    enabled?: boolean;
    month: number; // 1–12
    day: number; // 1–31
    timezoneOffset?: string; // e.g. "+07:00"
    countdownDaysBefore?: number; // default: 30
    showcaseDaysAfter?: number; // default: 10
    label?: string;
    celebrateLabel?: string;
}

export type BirthdayPhase = "hidden" | "countdown" | "celebrating";

export interface BirthdayCycleState {
    phase: BirthdayPhase;
    activeYear: number | null; // Year currently in the 10-day celebration window
    nextBirthdayMs: number | null; // Timestamp for the countdown target
    targetYear: number; // Current or upcoming cycle year
}

// ============================================================
// DEBUG TAG: Change to test any phase without editing dates:
//   "auto"        -> Real current date
//   "countdown"   -> Simulates 5 days before birthday
//   "celebrating" -> Simulates during the 10-day birthday window
//   "archived"    -> Simulates >10 days after birthday (moved to Archive)
// Or append ?debugBirthday=countdown | celebrating | archived to the URL!
// ============================================================
export const DEBUG_BIRTHDAY_MODE: "auto" | "countdown" | "celebrating" | "archived" = "auto";

const DAY_MS = 24 * 60 * 60 * 1000;

export function getBirthdayTimestamp(
    year: number,
    month: number,
    day: number,
    tz = "+07:00"
): number {
    const mm = String(month).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return new Date(`${year}-${mm}-${dd}T00:00:00${tz}`).getTime();
}

export function getResolvedDebugMode(): "auto" | "countdown" | "celebrating" | "archived" {
    if (typeof window !== "undefined") {
        const param = new URLSearchParams(window.location.search).get("debugBirthday");
        if (param === "countdown" || param === "celebrating" || param === "archived") {
            return param;
        }
        if (param === "true") return "celebrating";
    }
    return DEBUG_BIRTHDAY_MODE;
}

export function getBirthdayCycleState(
    cfg: BirthdayConfig,
    nowMs = Date.now(),
    availableYears: number[] = []
): BirthdayCycleState {
    const tz = cfg.timezoneOffset || "+07:00";
    const daysBefore = cfg.countdownDaysBefore ?? 30;
    const daysAfter = cfg.showcaseDaysAfter ?? 10;
    const mode = getResolvedDebugMode();
    const latestDataYear = availableYears.length > 0 ? Math.max(...availableYears) : new Date(nowMs).getFullYear();

    if (mode === "countdown") {
        return {
            phase: "countdown",
            activeYear: null,
            nextBirthdayMs: nowMs + 5 * DAY_MS + 3 * 3600 * 1000,
            targetYear: latestDataYear,
        };
    }
    if (mode === "celebrating") {
        return {
            phase: "celebrating",
            activeYear: latestDataYear,
            nextBirthdayMs: null,
            targetYear: latestDataYear,
        };
    }
    if (mode === "archived") {
        return {
            phase: "hidden",
            activeYear: null,
            nextBirthdayMs: null,
            targetYear: latestDataYear + 1,
        };
    }

    const currentYear = new Date(nowMs).getFullYear();

    // 1. Check if we are inside the 10-day celebration window (handles Dec -> Jan wrap)
    for (const y of [currentYear - 1, currentYear, currentYear + 1]) {
        const bdayMs = getBirthdayTimestamp(y, cfg.month, cfg.day, tz);
        if (nowMs >= bdayMs && nowMs < bdayMs + daysAfter * DAY_MS) {
            return {
                phase: "celebrating",
                activeYear: y,
                nextBirthdayMs: null,
                targetYear: y,
            };
        }
    }

    // 2. Find the next upcoming birthday
    const thisYearBday = getBirthdayTimestamp(currentYear, cfg.month, cfg.day, tz);
    const nextYear = nowMs < thisYearBday ? currentYear : currentYear + 1;
    const nextBdayMs = getBirthdayTimestamp(nextYear, cfg.month, cfg.day, tz);

    // 3. Show countdown only if within `countdownDaysBefore` (30 days)
    if (nextBdayMs - nowMs <= daysBefore * DAY_MS) {
        return {
            phase: "countdown",
            activeYear: null,
            nextBirthdayMs: nextBdayMs,
            targetYear: nextYear,
        };
    }

    // 4. Otherwise off-season: hide floating bubble
    return {
        phase: "hidden",
        activeYear: null,
        nextBirthdayMs: nextBdayMs,
        targetYear: nextYear,
    };
}

/**
 * Determines whether a specific birthday year's collection should be:
 * - "active"   -> Shown in the main Welcome News tab bar
 * - "archived" -> Shown inside the Birthday Archive modal
 * - "locked"   -> Upcoming year whose birthday hasn't arrived yet (hidden)
 */
export function getYearVisibility(
    year: number,
    cfg: BirthdayConfig,
    state: BirthdayCycleState,
    nowMs = Date.now()
): "active" | "archived" | "locked" {
    const mode = getResolvedDebugMode();
    if (mode === "celebrating") {
        return year === state.activeYear ? "active" : year < (state.activeYear ?? 0) ? "archived" : "locked";
    }
    if (mode === "archived") {
        return "archived";
    }
    if (mode === "countdown") {
        return year >= state.targetYear ? "locked" : "archived";
    }

    if (state.phase === "celebrating" && year === state.activeYear) {
        return "active";
    }

    const tz = cfg.timezoneOffset || "+07:00";
    const daysAfter = cfg.showcaseDaysAfter ?? 10;
    const bdayMs = getBirthdayTimestamp(year, cfg.month, cfg.day, tz);

    if (nowMs >= bdayMs + daysAfter * DAY_MS) {
        return "archived";
    }
    return "locked";
}