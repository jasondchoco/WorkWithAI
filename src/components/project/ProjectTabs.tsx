"use client";

import type { Project } from "@/lib/data/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import OverviewTab from "./tabs/OverviewTab";
import TechStackTab from "./tabs/TechStackTab";
import MetricsTab from "./tabs/MetricsTab";
import VersionHistoryTab from "./tabs/VersionHistoryTab";
import PrdTab from "./tabs/PrdTab";

interface ProjectTabsProps {
  project: Project;
  prdContent: string;
}

export default function ProjectTabs({ project, prdContent }: ProjectTabsProps) {
  const tabs = [
    {
      value: "overview",
      label: "Overview",
      content: <OverviewTab project={project} />,
    },
    {
      value: "tech-stack",
      label: "Tech Stack",
      content: <TechStackTab techStack={project.techStack} />,
    },
    {
      value: "metrics",
      label: "Metrics",
      content: <MetricsTab metrics={project.metrics} status={project.status} slug={project.slug} />,
    },
    {
      value: "version-history",
      label: "Version History",
      content: <VersionHistoryTab versionHistory={project.versionHistory} />,
    },
    {
      value: "prd",
      label: "PRD",
      content: <PrdTab content={prdContent} />,
    },
  ];

  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="w-full overflow-x-auto justify-start" variant="line">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
