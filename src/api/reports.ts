const API_URL = "http://localhost:3001";

export interface Report {
  id: string;
  postId: string;
  reportedUser: string;
  reportedBy: string;
  reason: string;
}

export async function addReport(report: Omit<Report, "id">): Promise<Report> {
  const res = await fetch(`${API_URL}/reports`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(report)
  });
  return res.json();
}

export async function fetchReports(): Promise<Report[]> {
  const res = await fetch(`${API_URL}/reports`);
  return res.json();
}

export async function deleteReport(id: string): Promise<void> {
  await fetch(`${API_URL}/reports/${id}`, { method: "DELETE" });
}
