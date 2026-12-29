import { PageHero } from "@/components/Sections";
import { Action } from "@/components/Elements";
export default function Missing() {
  return (
    <>
      <PageHero label="404" title="Page not found." />
      <div className="wrap pb-32">
        <Action href="/">Return home</Action>
      </div>
    </>
  );
}
