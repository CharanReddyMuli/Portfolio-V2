import { useEffect, useState } from "react";
import gh from "../data/gitResponse.json";
import lc from "../data/LeetcodeResponse.json";
import { git, activitySource } from "./content";
import { ExternalLink, Github, Code2 } from "lucide-react";
function useSnapshot<T>(file: string, local: T, check: (value: T) => boolean) {
  const [data, set] = useState(local);
  useEffect(() => {
    const controller = new AbortController();
    async function update() {
      try {
        const r = await fetch(activitySource + file, {
          cache: "no-cache",
          signal: controller.signal,
        });
        if (r.ok) {
          const value = await r.json();
          if (check(value)) set(value);
        }
      } catch {
        /* Retain last usable snapshot when offline. */
      }
    }
    update();
    const timer = setInterval(update, 900000);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [file]);
  return data;
}
function calendar(g: typeof gh) {
  return g.data.user.contributionsCollection.contributionCalendar;
}
function submissions(l: typeof lc) {
  return JSON.parse(l.data.matchedUser.submissionCalendar) as Record<
    string,
    number
  >;
}
export default function Activity() {
  const [leetcode, toggle] = useState(false);
  const g = useSnapshot(
    "gitResponse.json",
    gh,
    (v) =>
      calendar(v).weeks.length > 0 &&
      calendar(v).weeks.every((w) =>
        w.contributionDays.every(
          (d) =>
            Number.isFinite(Date.parse(d.date)) &&
            Number.isFinite(d.contributionCount),
        ),
      ) &&
      Number.isFinite(v.data.user.repoCount.totalCount) &&
      Number.isFinite(v.data.user.followers.totalCount) &&
      Array.isArray(v.data.user.languageBreakdown),
  );
  const l = useSnapshot(
    "LeetcodeResponse.json",
    lc,
    (v) =>
      !!submissions(v) &&
      v.data.matchedUser.submitStats.totalSubmissionNum.some(
        (x) => x.difficulty === "All",
      ) &&
      v.data.matchedUser.submitStats.acSubmissionNum.some(
        (x) => x.difficulty === "All",
      ) &&
      !!v.data.matchedUser.userCalendar &&
      Array.isArray(v.data.matchedUser.badges) &&
      !!v.data.matchedUser.profile,
  );
  const u = l.data.matchedUser,
    c = calendar(g),
    s = submissions(l),
    all = u.submitStats.acSubmissionNum.find((x) => x.difficulty === "All")!,
    total = u.submitStats.totalSubmissionNum.find(
      (x) => x.difficulty === "All",
    )!.submissions;
  const stats = leetcode
    ? [
        [all.count, "Solved"],
        [u.userCalendar.streak, "Streak (days)"],
        [
          total ? ((100 * all.submissions) / total).toFixed(1) + "%" : "—",
          "Acceptance",
        ],
        [u.userCalendar.totalActiveDays, "Active days"],
      ]
    : [
        [c.totalContributions, "Contributions"],
        [g.data.user.repoCount.totalCount, "Repositories"],
        [g.data.user.followers.totalCount, "Followers"],
        [
          c.weeks
            .flatMap((w) => w.contributionDays)
            .filter((d) => d.contributionCount > 0).length,
          "Active days",
        ],
      ];
  const colors = ["#53ddb2", "#efb451", "#fc8181"];
  const bars = leetcode
    ? u.submitStats.acSubmissionNum
        .filter((x) => x.difficulty !== "All")
        .map((x, i) => ({
          name: x.difficulty,
          color: colors[i],
          label: x.count,
          percentage: (100 * x.count) / (all.count || 1),
        }))
    : g.data.user.languageBreakdown
        .slice(0, 6)
        .map((x) => ({ ...x, label: x.percentage + "%" }));
  const [tip, show] = useState("");
  return (
    <section id="activity">
      <div className="wrap">
        <div className="flex flex-wrap justify-between items-center gap-5 mb-8">
          <div>
            <span className="eyebrow">SMALL STEPS. CONSISTENT PROGRESS.</span>
            <h2 className="mt-3">
              The work between the projects<span>.</span>
            </h2>
          </div>
          <div className="switch">
            {["GitHub", "LeetCode"].map((t, i) => (
              <button
                key={t}
                aria-pressed={leetcode === !!i}
                onClick={() => {
                  toggle(!!i);
                  show("");
                }}
              >
                {i ? <Code2 /> : <Github />}
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="panel" key={String(leetcode)}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map(([n, label]) => (
              <div key={label}>
                <strong className="text-3xl">{n}</strong>
                <p>{label}</p>
              </div>
            ))}
          </div>
          <div className="heat" onMouseLeave={() => show("")}>
            {c.weeks.map((w, i) => (
              <div key={i}>
                {w.contributionDays.map((d) => {
                  const n = leetcode
                    ? s[Date.parse(d.date) / 1000] || 0
                    : d.contributionCount;
                  const info =
                    d.date +
                    " · " +
                    n +
                    (leetcode ? " submissions" : " contributions");
                  return (
                    <i
                      key={d.date}
                      title={info}
                      onPointerEnter={() => show(info)}
                      onClick={() => show(info)}
                      style={{
                        background: n ? "var(--mint)" : "var(--line)",
                        opacity: n ? Math.min(1, 0.23 + n * 0.105) : 1,
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-3 text-xs mono">
            <span>
              {tip ||
                c.weeks[0].contributionDays[0].date +
                  " — " +
                  c.weeks.at(-1)!.contributionDays.at(-1)!.date}
            </span>
            <a
              href={leetcode ? "https://leetcode.com/u/CharanReddyMuli/" : git}
            >
              View {leetcode ? "LeetCode" : "GitHub"} profile <ExternalLink />
            </a>
          </div>
          <div className="flex h-2 rounded-full overflow-hidden mt-8">
            {bars.map((x) => (
              <div
                key={x.name}
                style={{ width: x.percentage + "%", background: x.color }}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm">
            {bars.map((x) => (
              <span key={x.name}>
                <b style={{ color: x.color }}>● </b>
                {x.name} {x.label}
              </span>
            ))}
          </div>
          {leetcode && (
            <p className="mt-5">
              Rank #{u.profile.ranking.toLocaleString("en-US")}{" "}
              {u.badges.map((b) => (
                <span key={b.id}> · {b.displayName}</span>
              ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
