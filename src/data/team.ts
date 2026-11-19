import teamData from "./team.json";

export type TeamMember = {
    slug: string;
    name: string;
    role: string;
    department: string;
    linkedin: string;
    photo: string | null;
    isFounder: boolean;
    approved: boolean;
};

const ALL = teamData as TeamMember[];

/** Only people who agreed to appear are shown. Founders come first, then the order of team.json. */
export const TEAM: TeamMember[] = [
    ...ALL.filter((m) => m.approved && m.isFounder),
    ...ALL.filter((m) => m.approved && !m.isFounder),
];

export const FOUNDERS: TeamMember[] = TEAM.filter((m) => m.isFounder);

export const initials = (name: string) =>
    name
        .split(/\s+/)
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
