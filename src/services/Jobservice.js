import { API_BASE_URL } from "../constants";

export async function fetchJobs() {
  try {
    const response = await fetch(`${API_BASE_URL}`);
    return await response.json();
  } catch (error) {
    throw new Error("Failed to fetch jobs");
  }
}
