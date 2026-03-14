import { httpsCallable } from 'firebase/functions';
import { functionsClient } from '../lib/firebase';
import { TriviaResponse } from '../types/wine';

type GenerateTriviaInput = {
  wineName: string;
};

export const generateTrivia = async (wineName: string): Promise<string> => {
  try {
    const callable = httpsCallable<GenerateTriviaInput, TriviaResponse>(
      functionsClient,
      'generateWineTrivia',
    );

    const response = await callable({ wineName });

    if (!response.data?.trivia) {
      throw new Error('Trivia not found');
    }

    return response.data.trivia;
  } catch {
    throw new Error('雑学の生成に失敗しました。');
  }
};
