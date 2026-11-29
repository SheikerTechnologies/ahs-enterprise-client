import type { Project } from "./data";

/** Specification rows shown on a project page when the admin didn't enter custom ones. */
export function defaultDetails(p: Pick<Project, "client" | "location" | "year" | "duration" | "scope" | "status">) {
  return [
    { label: "Client", value: p.client },
    { label: "Location", value: p.location },
    { label: "Year", value: p.year },
    { label: "Duration", value: p.duration },
    { label: "Scope", value: p.scope },
    { label: "Status", value: p.status === "COMPLETED" ? "Completed" : "Ongoing" },
  ];
}
