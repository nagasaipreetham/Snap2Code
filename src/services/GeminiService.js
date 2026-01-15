import { GoogleGenAI } from '@google/genai';

export class GeminiService {
    static client = null;

    static initialize() {
        if (this.client) return;

        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error('Gemini API key not found');
        }

        this.client = new GoogleGenAI({ apiKey });
    }

    static async detectCodeFromImage(imageData, retries = 2) {
        try {
            this.initialize();

            // Convert base64 data URL to just the base64 string
            const base64Data = imageData.includes(',')
                ? imageData.split(',')[1]
                : imageData;

            const prompt = `Analyze the whole image and then detect the code in it and only send the code that is present in the image with a little bit of auto completion and correction. No extra implementations. Only give the code.`;

            const response = await this.client.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: [
                    {
                        inlineData: {
                            mimeType: 'image/png',
                            data: base64Data
                        }
                    },
                    { text: prompt }
                ]
            });

            const responseText = response.text || 'No code detected';

            // Extract code from the response (remove markdown code blocks if present)
            const codeMatch = responseText.match(/```[\w]*\n?([\s\S]*?)```/);
            if (codeMatch) {
                return codeMatch[1].trim();
            }

            return responseText.trim();
        } catch (error) {
            console.error('Gemini API Error:', error);

            // Check if it's a 503 overload error and retry
            const errorMessage = error.message || '';
            const isOverloaded = errorMessage.includes('503') ||
                errorMessage.includes('overloaded') ||
                errorMessage.includes('UNAVAILABLE');

            if (isOverloaded && retries > 0) {
                console.log(`API overloaded, retrying... (${retries} attempts left)`);
                // Wait 2 seconds before retry
                await new Promise(resolve => setTimeout(resolve, 2000));
                return this.detectCodeFromImage(imageData, retries - 1);
            }

            // Improved error messages
            if (isOverloaded) {
                throw new Error('Gemini API is currently overloaded. Please try again in a few moments.');
            }

            throw new Error('Failed to detect code using AI: ' + (error.message || 'Unknown error'));
        }
    }

    // Legacy method for text-based detection (kept for backward compatibility)
    static async detectCode(text) {
        try {
            this.initialize();

            const prompt = `Analyze the following text extracted from a video screenshot and identify any code snippets. 
Extract only the code portions and format them properly. If multiple code snippets are found, separate them clearly.
If no code is found, return "No code detected".

Text to analyze:
${text}

Please return only the code snippets without any additional explanation.`;

            const response = await this.client.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: prompt
            });

            return response.text || 'No code detected';
        } catch (error) {
            console.error('Gemini API Error:', error);
            throw new Error('Failed to detect code using AI');
        }
    }
}
