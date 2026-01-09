import axios from "axios";
import config from "../config/index.js";
import logger from "../utils/logger.js";

class PDFDataService {
  async getDueDiligenceAnalysis(data: { token: string }) {
    try {
      const { token } = data;
      const url = `${config.api.url}/due-diligence/analysis`;
      const response = await axios.get<{ data: any }>(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data.content;
    } catch (error) {
      logger.error(
        `Error fetching Get Due Diligence Analysis`,
        error
      );
      return null;
    }
  }
}

export default new PDFDataService();
