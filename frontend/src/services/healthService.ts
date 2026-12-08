
import { API_BASE_URL } from "../config/api";

export const wakeUpServer = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);

    return response.ok;
  } catch (error) {
    console.error("Backend wake-up failed:", error);
    return false;
  }
};
