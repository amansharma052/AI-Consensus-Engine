import axios from 'axios';

export interface JudgeData {
  solution_1_score: number;
  solution_2_score: number;
  solution_1_reasoning: string;
  solution_2_reasoning: string;
}

export interface InvokeResponse {
  success: boolean;
  result: {
    solution_1: string;
    solution_2: string;
    judge: JudgeData;
  };
}

const API_BASE_URL = 'http://localhost:3000';

export const invokeGraph = async (input: string): Promise<InvokeResponse> => {
  const response = await axios.post<InvokeResponse>(`${API_BASE_URL}/invoke`, { input });
  return response.data;
};
