import StatCard from "./StatCard";
import type { CodechefStats, GithubStats, LeetcodeStats } from "../types";
import leetcodeSvg from "@/asset/svgs/leetcode.svg";
import githubSvg from "@/asset/svgs/tech-stack/devops/github-light.svg";
import codechefSvg from "@/asset/svgs/codechef-light.svg";
import type { StaticImageData } from "next/image";

type Props = {
  leetcode: LeetcodeStats | null;
  github: GithubStats | null;
  codechef: CodechefStats | null;
};

export default function OverviewGrid({ leetcode, github, codechef }: Props) {
  const totalSolved = (leetcode?.total ?? 0) + (codechef?.solved ?? 0);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5 sm:gap-3 mb-8">
      <StatCard
        num="01"
        label="Problems Solved"
        value={totalSolved ? totalSolved.toLocaleString() : "—"}
        subIcon={leetcodeSvg as StaticImageData}
        iconAlt="LeetCode"
        subIcon2={codechefSvg as StaticImageData}
        icon2Alt="CodeChef"
        sub="LeetCode | CodeChef"
        accent
      />
      <StatCard
        num="02"
        label="GitHub Repos"
        value={github?.publicRepos ?? "—"}
        icon={githubSvg as StaticImageData}
        iconAlt="GitHub"
        sub={`${github?.totalStars ?? 0} stars`}
      />
      <StatCard
        num="03"
        label="LeetCode Rating"
        value={leetcode?.rating || "—"}
        icon={leetcodeSvg as StaticImageData}
        iconAlt="LeetCode"
        sub={leetcode?.globalRank ? `#${leetcode.globalRank.toLocaleString("en-IN")} global` : "—"}
      />
      <StatCard
        num="04"
        label="CodeChef Rating"
        value={codechef?.rating || "—"}
        icon={codechefSvg as StaticImageData}
        iconAlt="CodeChef"
        stars={codechef?.stars ?? 0}
        sub={codechef?.stars ? `${codechef.stars}-star` : "—"}
      />
    </div>
  );
}
