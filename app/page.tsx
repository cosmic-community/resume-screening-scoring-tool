import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResumeScoringApp from "@/components/ResumeScoringApp";
import { getAppSettings, getJobRoles } from "@/lib/cosmic";

export default async function HomePage() {
  const [jobRoles, appSettings] = await Promise.all([getJobRoles(), getAppSettings()]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ResumeScoringApp jobRoles={jobRoles} appSettings={appSettings} />
      </main>
      <Footer />
    </div>
  );
}