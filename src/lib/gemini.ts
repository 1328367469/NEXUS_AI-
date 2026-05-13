import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function analyzeResume(content: string) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = `Analyze this resume and provide a JSON report with: summary, topSkills (array), experienceSummary, and suggestedImprovement. Content: ${content}`;
  
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini Analysis Failed:', error);
    return null;
  }
}

export async function matchJD(resume: string, jd: string) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = `Match this resume against this JD. Provide a score (0-100) and a gapAnalysis report. 
  Resume: ${resume} 
  JD: ${jd}`;
  
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini Matching Failed:', error);
    return null;
  }
}

export async function generateInterviewQuestions(jd: string, skills: string[]) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = `Generate 5 technical interview questions based on this JD and these candidate skills: ${skills.join(', ')}. JD: ${jd}`;
  
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Question Generation Failed:', error);
    return null;
  }
}
