import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/content";
import {
  About,
  Contact,
  Education,
  Experience,
  Footer,
  Header,
  Hero,
  Stack,
} from "@/shared/components";
import { ContactRail, SocialRail } from "@/shared/ui";
import styles from "./page.module.scss";

const Home = ({ params }: { params: { locale: string } }) => {
  if (!isLocale(params.locale)) notFound();

  const { locale } = params;
  const content = getContent(locale);

  return (
    <>
      <Header nav={content.nav} ui={content.ui} locale={locale} />
      <SocialRail />
      <ContactRail />
      <main className={styles.main}>
        <Hero profile={content.profile} ctaLabel={content.ui.heroCta} />
        <About title={content.sections.about} about={content.about} name={content.profile.name} />
        <Stack title={content.sections.stack} groups={content.stack} />
        <Experience
          title={content.sections.experience}
          items={content.experience}
          ariaLabel={content.ui.workplaces}
        />
        <Education title={content.sections.education} education={content.education} />
        <Contact title={content.sections.contact} contact={content.contact} />
      </main>
      <Footer
        ui={content.ui}
        name={content.profile.name}
        location={content.profile.location}
      />
    </>
  );
};

export default Home;
