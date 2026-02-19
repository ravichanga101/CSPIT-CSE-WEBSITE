import Header from "@/components/Header";
import MainMenu from "@/components/MainMenu";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";

// ── Views ──────────────────────────────────────────────────────────────────
import HomePage from "@/views/home";
// Lab views
import LabAclPage from "@/views/lab_acl";
import LabAimlPage from "@/views/lab_aiml";
import LabCslPage from "@/views/lab_csl";
import LabDelPage from "@/views/lab_del";
import LabHpcPage from "@/views/lab_hpc";
import LabInsPage from "@/views/lab_ins";
import LabIotPage from "@/views/lab_iot";
import LabMwdPage from "@/views/lab_mwd";
import LabNetworkPage from "@/views/lab_network";
import LabOslPage from "@/views/lab_osl";
import LabPlPage from "@/views/lab_pl";
import LabSsPage from "@/views/lab_ss";
import SFeedbackPage from "@/views/s_feedback";

// ── View Registry ──────────────────────────────────────────────────────────
// Maps ?v=<key> → Component (mirrors PHP's include "view/".$page[0].".php")
const viewRegistry: Record<string, ComponentType> = {
  home: HomePage,
  // Labs
  lab_acl: LabAclPage,
  lab_aiml: LabAimlPage,
  lab_csl: LabCslPage,
  lab_del: LabDelPage,
  lab_hpc: LabHpcPage,
  lab_ins: LabInsPage,
  lab_iot: LabIotPage,
  lab_mwd: LabMwdPage,
  lab_network: LabNetworkPage,
  lab_osl: LabOslPage,
  lab_pl: LabPlPage,
  lab_ss: LabSsPage,
  s_feedback: SFeedbackPage,
};

interface PageProps {
  searchParams: Promise<{ v?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;

  // Replicate PHP logic: $page = explode("?", $_REQUEST['v'])[0] || "home"
  const rawView = params.v ?? "home";
  const viewName = rawView.split("?")[0] || "home";

  // Sanitize: only allow alphanumeric + underscore (prevent path traversal)
  if (!/^[a-zA-Z0-9_]+$/.test(viewName)) {
    notFound();
  }

  const ViewComponent = viewRegistry[viewName];

  if (!ViewComponent) {
    notFound();
  }

  return (
    <>
      <Header />
      <MainMenu />
      <main>
        <ViewComponent />
      </main>
      <Footer />
    </>
  );
}
