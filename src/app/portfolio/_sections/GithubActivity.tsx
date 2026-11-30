import Reveal from "@/_components/animations/Reveal";
import GithubIcon from "@/_components/icons/GithubIcon";
import ContributionGraph from "@/_components/ui/ContributionGraph";
import {
  getContributionCalendar,
  getProjectsByDate,
  GITHUB_USERNAME,
} from "@/lib/github";

const numberFormatter = new Intl.NumberFormat("fr-FR");
const monthFormatter = new Intl.DateTimeFormat("fr-FR", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// La police n'a pas l'espace fine insécable utilisée par Intl en français.
function formatNumber(value: number) {
  return numberFormatter.format(value).replace(/ /g, " ");
}

export default async function GithubActivity() {
  const calendar = await getContributionCalendar();
  if (!calendar) return null;

  const days = calendar.weeks.flat();
  const from = monthFormatter.format(new Date(days[0].date));
  const to = monthFormatter.format(new Date(days[days.length - 1].date));
  const projectsByDate = await getProjectsByDate(
    days[0].date,
    days[days.length - 1].date,
  );

  return (
    <Reveal delay={0.2} className="mt-10 md:mt-12">
      <div className="flex flex-col gap-5 rounded-2xl border border-encre/15 bg-paper p-4 shadow-md sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="text-base font-bold">
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mon année de code sur GitHub (ouvre mon profil GitHub dans un nouvel onglet)"
              className="group inline-flex items-center gap-2 rounded-md text-rosewood transition-colors duration-300 hover:text-prune focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rosewood"
            >
              <GithubIcon
                className="h-4.5 w-4.5 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:-rotate-[18deg] group-hover:scale-125 group-focus-visible:-rotate-[18deg] group-focus-visible:scale-125"
                aria-hidden="true"
              />
              <span className="link-underline group-hover:after:origin-left group-hover:after:[transform:scaleX(1)] group-focus-visible:after:[transform:scaleX(1)]">
                Mon année de code sur GitHub
              </span>
            </a>
          </h3>
          <p className="text-base text-encre/80">
            <strong className="text-encre">
              {formatNumber(calendar.total)} contributions
            </strong>{" "}
            de {from} à {to}
          </p>
        </div>

        <ContributionGraph
          calendar={calendar}
          projectsByDate={projectsByDate}
        />
      </div>
    </Reveal>
  );
}
