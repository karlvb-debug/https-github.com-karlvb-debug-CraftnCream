import { GoogleGenAI } from "@google/genai";
import fs from "fs";

async function run() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: 'A warm and inviting photograph of a coffee table. On the table, there is a cup of premium specialty coffee, a bowl of delicious ice cream, and colorful children\'s art supplies like paint brushes and palettes. The environment is a cozy, modern cafe with soft natural lighting.',
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      const base64EncodeString = part.inlineData.data;
      if (!fs.existsSync('public')) {
        fs.mkdirSync('public');
      }
      fs.writeFileSync('public/hero.jpg', Buffer.from(base64EncodeString, 'base64'));
      console.log('Image saved to public/hero.jpg');
      break;
    }
  }
}

run().catch(console.error);
