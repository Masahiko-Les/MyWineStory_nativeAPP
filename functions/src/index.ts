import { defineSecret } from 'firebase-functions/params';
import { HttpsError, onCall } from 'firebase-functions/v2/https';

const OPENAI_API_KEY = defineSecret('OPENAI_API_KEY');

type GenerateWineTriviaRequest = {
  wineName?: unknown;
};

type OpenAIResponse = {
  output_text?: string;
};

const buildPrompt = (wineName: string): string => {
  return `次のワイン名に関する短くて親しみやすい雑学を、日本語で1つだけ出力してください。300文字以内にしてください。お酒を飲みながら楽しめる、やわらかい読み味にしてください。不明確な銘柄の場合は、断定しすぎず、一般的なワイン知識として自然に書いてください。ワイン名: ${wineName}`;
};

export const generateWineTrivia = onCall(
  {
    region: 'asia-northeast1',
    secrets: [OPENAI_API_KEY],
  },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'Authentication required.');
    }

    const data = request.data as GenerateWineTriviaRequest;
    const wineName = typeof data.wineName === 'string' ? data.wineName.trim() : '';

    if (!wineName) {
      throw new HttpsError('invalid-argument', 'wineName is required.');
    }

    try {
      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY.value()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4.1-mini',
          input: buildPrompt(wineName),
          temperature: 0.8,
          max_output_tokens: 220,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`OpenAI API failed: ${response.status} ${text}`);
      }

      const json = (await response.json()) as OpenAIResponse;
      const trivia = (json.output_text ?? '').trim();

      if (!trivia) {
        throw new Error('Trivia text is empty.');
      }

      return {
        trivia: trivia.slice(0, 300),
      };
    } catch (error) {
      console.error('generateWineTrivia error', error);
      throw new HttpsError('internal', '雑学の生成に失敗しました。');
    }
  },
);
