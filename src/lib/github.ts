export const GITHUB_USERNAME = "Alexandre74739";

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface ContributionCalendar {
  total: number;
  weeks: ContributionDay[][];
}

export interface DayProject {
  name: string;
  url: string;
  count: number;
}

export type ProjectsByDate = Record<string, DayProject[]>;

const LEVELS: Record<string, ContributionLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const ONE_DAY = 86_400_000;

async function githubGraphQL<T>(
  query: string,
  variables: Record<string, unknown>,
): Promise<T | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T; errors?: unknown };
    return json.errors ? null : (json.data ?? null);
  } catch {
    return null;
  }
}

const CALENDAR_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

interface CalendarData {
  user: {
    contributionsCollection: {
      contributionCalendar: {
        totalContributions: number;
        weeks: {
          contributionDays: {
            date: string;
            contributionCount: number;
            contributionLevel: string;
          }[];
        }[];
      };
    };
  } | null;
}

// Renvoie null (section masquée) si le jeton manque ou si l'API échoue :
// la page ne doit jamais casser à cause de GitHub.
export async function getContributionCalendar(
  login: string = GITHUB_USERNAME,
): Promise<ContributionCalendar | null> {
  const data = await githubGraphQL<CalendarData>(CALENDAR_QUERY, { login });
  const calendar = data?.user?.contributionsCollection.contributionCalendar;
  if (!calendar) return null;

  return {
    total: calendar.totalContributions,
    weeks: calendar.weeks.map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVELS[day.contributionLevel] ?? 0,
      })),
    ),
  };
}

const PROJECTS_QUERY = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        commitContributionsByRepository(maxRepositories: 100) {
          repository { nameWithOwner url isPrivate }
          contributions(first: 100) { nodes { occurredAt commitCount } }
        }
        pullRequestContributionsByRepository(maxRepositories: 100) {
          repository { nameWithOwner url isPrivate }
          contributions(first: 100) { nodes { occurredAt } }
        }
        issueContributionsByRepository(maxRepositories: 100) {
          repository { nameWithOwner url isPrivate }
          contributions(first: 100) { nodes { occurredAt } }
        }
      }
    }
  }
`;

interface RepoContributions<Node> {
  repository: { nameWithOwner: string; url: string; isPrivate: boolean };
  contributions: { nodes: Node[] };
}

interface ProjectsData {
  user: {
    contributionsCollection: {
      commitContributionsByRepository: RepoContributions<{
        occurredAt: string;
        commitCount: number;
      }>[];
      pullRequestContributionsByRepository: RepoContributions<{
        occurredAt: string;
      }>[];
      issueContributionsByRepository: RepoContributions<{
        occurredAt: string;
      }>[];
    };
  } | null;
}

// Projets publics travaillés chaque jour. Les dépôts privés sont écartés même si
// le jeton y donnait accès : leurs noms ne doivent jamais apparaître sur le site.
export async function getProjectsByDate(
  from: string,
  to: string,
  login: string = GITHUB_USERNAME,
): Promise<ProjectsByDate> {
  // L'API plafonne à 100 jours par dépôt et par requête : on découpe en tranches de 90 jours.
  const ranges: { from: string; to: string }[] = [];
  const end = new Date(`${to}T23:59:59Z`).getTime();
  for (let start = new Date(`${from}T00:00:00Z`).getTime(); start <= end; start += 90 * ONE_DAY) {
    ranges.push({
      from: new Date(start).toISOString(),
      to: new Date(Math.min(start + 90 * ONE_DAY - 1000, end)).toISOString(),
    });
  }

  const results = await Promise.all(
    ranges.map((range) =>
      githubGraphQL<ProjectsData>(PROJECTS_QUERY, { login, ...range }),
    ),
  );

  const byDate = new Map<string, Map<string, DayProject>>();
  const add = (
    repo: RepoContributions<unknown>["repository"],
    occurredAt: string,
    count: number,
  ) => {
    if (repo.isPrivate) return;
    const date = occurredAt.slice(0, 10);
    const day = byDate.get(date) ?? new Map<string, DayProject>();
    const name = repo.nameWithOwner.startsWith(`${login}/`)
      ? repo.nameWithOwner.slice(login.length + 1)
      : repo.nameWithOwner;
    const project = day.get(name) ?? { name, url: repo.url, count: 0 };
    project.count += count;
    day.set(name, project);
    byDate.set(date, day);
  };

  for (const data of results) {
    const collection = data?.user?.contributionsCollection;
    if (!collection) continue;
    for (const repo of collection.commitContributionsByRepository)
      for (const node of repo.contributions.nodes)
        add(repo.repository, node.occurredAt, node.commitCount);
    for (const repo of [
      ...collection.pullRequestContributionsByRepository,
      ...collection.issueContributionsByRepository,
    ])
      for (const node of repo.contributions.nodes)
        add(repo.repository, node.occurredAt, 1);
  }

  return Object.fromEntries(
    [...byDate].map(([date, projects]) => [
      date,
      [...projects.values()].sort((a, b) => b.count - a.count),
    ]),
  );
}
