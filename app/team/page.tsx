import PageBanner from "@/components/common/PageBanner";
import TeamGrid from "@/components/team/TeamGrid";
import { teamPageData } from "@/data/data";

export default function TeamPage() {
  return (
    <>
      <PageBanner title={teamPageData.banner.title} />
      <TeamGrid />
    </>
  );
}
