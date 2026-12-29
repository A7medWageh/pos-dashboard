import type { ApiGet } from "@/lib/http-types";
import type { TeamMemberItem } from "./types";

export const TEAM_MEMBERS_PATH = "/team-member/team-members";

export function teamMembersListUrl(page: number, perPage: number): string {
  return `${TEAM_MEMBERS_PATH}?page=${page}&per_page=${perPage}`;
}

export function parseTeamMembersList(data: unknown): {
  rows: TeamMemberItem[];
} | null {
  const root = data as {
    status?: boolean;
    body?: { team_members?: { data?: TeamMemberItem[] } };
  };
  if (!root?.status || !root.body?.team_members?.data) return null;
  const rows = root.body.team_members.data ?? [];
  return { rows };
}

export async function requestTeamMembersList(
  get: ApiGet,
  page = 1,
  perPage = 100,
) {
  const res = await get(teamMembersListUrl(page, perPage), {
    omitAuthorization: true,
  });
  if (!res.data) return null;
  return parseTeamMembersList(res.data);
}
