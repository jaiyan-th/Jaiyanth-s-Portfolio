import type { ReactNode } from "react";

export function getProjectTheme(id: string) {
  switch (id) {
    case "sql-query-agent":
      return { cardBg: "bg-[#E0F2FE]", stripe: "bg-[#38BDF8]", pillBg: "bg-white" };
    case "fake-news-detector":
      return { cardBg: "bg-[#FEF9C3]", stripe: "bg-[#FFD13B]", pillBg: "bg-white" };
    case "smarthire-ai":
      return { cardBg: "bg-[#EDE9FE]", stripe: "bg-[#6C47FF]", pillBg: "bg-white" };
    case "delhi-citizen-connect":
      return { cardBg: "bg-[#DCFCE7]", stripe: "bg-[#4DE07C]", pillBg: "bg-white" };
    default:
      return { cardBg: "bg-white", stripe: "bg-[#6C47FF]", pillBg: "bg-[#FAF8F5]" };
  }
}

export function renderProjectTitle(id: string, defaultTitle: string): ReactNode {
  const accentClass = "font-serif-italic italic font-normal text-[#6C47FF]";

  if (id === "sql-query-agent") {
    return (
      <>
        SQL Query Agent —{" "}
        <em className={accentClass}>Natural Language to SQL</em>
      </>
    );
  }
  if (id === "fake-news-detector") {
    return (
      <>
        AI News Verification —{" "}
        <em className={accentClass}>Vector RAG Fact-Checking</em>
      </>
    );
  }
  if (id === "smarthire-ai") {
    return (
      <>
        SmartHire AI —{" "}
        <em className={accentClass}>Mock Interview &amp; Assessment</em>
      </>
    );
  }
  if (id === "delhi-citizen-connect") {
    return (
      <>
        Delhi Citizen Connect —{" "}
        <em className={accentClass}>AI Civic Grievance Portal</em>
      </>
    );
  }
  return defaultTitle;
}
