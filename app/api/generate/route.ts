import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

let _client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!_client) {
    _client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || 'dummy',
      baseURL: 'https://api.deepseek.com/v1',
    });
  }
  return _client;
}

export async function POST(req: NextRequest) {
  try {
    const { currentSavings, monthlyContribution, employerMatch, annualIncome, retirementAge, currentAge, riskProfile } = await req.json();

    const prompt = `You are an AI retirement savings advisor. Based on the following inputs, provide a comprehensive retirement projection:

- Current savings: $${currentSavings}
- Monthly contribution: $${monthlyContribution}
- Employer match: ${employerMatch}%
- Annual income: $${annualIncome}
- Current age: ${currentAge}
- Target retirement age: ${retirementAge}
- Risk profile: ${riskProfile}

Generate a detailed retirement analysis including:
1. Projected nest egg at retirement under conservative (5%), moderate (7%), and aggressive (9%) return scenarios
2. Income replacement ratio (what percentage of pre-retirement income your savings will provide)
3. Social Security benefit estimate (use a reasonable estimate based on the income provided)
4. Whether the user is on track for retirement readiness
5. Catch-up contribution recommendations if off track
6. Key milestones and checkpoint savings targets

Format the output with clear sections, dollar amounts, and actionable advice.`;

    const completion = await getClient().chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1500,
      temperature: 0.7,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error('DeepSeek API error:', error);
    return NextResponse.json({ error: 'Failed to generate retirement projection' }, { status: 500 });
  }
}
