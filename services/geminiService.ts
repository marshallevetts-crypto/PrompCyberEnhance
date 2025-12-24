
import { GoogleGenAI } from "@google/genai";

async function withRetry<T>(
  fn: () => Promise<T>,
  onRetry: (attempt: number, error: any) => void,
  maxRetries = 3,
  baseDelay = 2000
): Promise<T> {
  let lastError: any;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      const errorMessage = error.message || "";
      const isOverloaded = errorMessage.includes("overloaded") || errorMessage.includes("503");
      const isRateLimited = errorMessage.includes("429") || errorMessage.includes("quota");

      if (attempt < maxRetries && (isOverloaded || isRateLimited)) {
        const delay = baseDelay * Math.pow(2, attempt - 1);
        onRetry(attempt, error);
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
  throw lastError;
}

export const generateVelvetImage = async (customPrompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemPrompt = `An original fictional character design called 'THE NEON OPERATOR'. 
  The design is a futuristic digital relic, a 'rotting hologram' with visible digital erosion. 
  The entity features a glowing green fiber-optic mohawk that is flickering and fraying. 
  The face is an obsidian visor with glowing green cracks. The body is composed of moss-like glowing green circuit patterns and 
  shredded, oxidized metal plating. 
  The aesthetic is ancient cyberpunk, high-contrast neon green on pitch black. 
  Cinematic high-fidelity digital art, moody atmospheric lighting, and floating data debris. ${customPrompt}`;

  return withRetry(
    async () => {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: systemPrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      throw new Error("RECONSTRUCTION FAILED: Empty response signal.");
    },
    (attempt) => console.log(`Image synthesis attempt ${attempt} failed. Retrying...`)
  );
};

export const generateVelvetVideo = async (
  customPrompt: string, 
  onProgress: (msg: string) => void,
  sourceImage?: string
): Promise<string> => {
  const aistudio = (window as any).aistudio;
  if (typeof aistudio !== 'undefined') {
    const hasKey = await aistudio.hasSelectedApiKey();
    if (!hasKey) {
      onProgress("Initiating API key handshake for deep archive access...");
      await aistudio.openSelectKey();
    }
  }

  const videoPrompt = `A cinematic music-video style loop of a 'rotting digital ghost' known as THE NEON OPERATOR. 
  The character is undergoing intense digital decay and rotting. 
  The motion is a slow, rhythmic head nod and flickering of the holographic frame. 
  The visual style is 'Corrupted Data' with unstable flickering, pixel-shredding, and 
  oxidized metal textures. The background is a dark void filled with rhythmic, flickering green laser beams and 
  unstable signal noise. High-definition 4k aesthetic with cinematic lighting and 
  heavy analog video glitch effects. ${customPrompt}`;

  onProgress(sourceImage ? "Analyzing Still Frame for Animation..." : "Accessing corrupted sector...");
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // If we have a source image, we pass it to the model
  const imageParam = sourceImage ? {
    imageBytes: sourceImage.split(',')[1],
    mimeType: 'image/png'
  } : undefined;

  let operation = await withRetry(
    () => ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: videoPrompt,
      image: imageParam,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    }),
    (attempt) => onProgress(`Connection attempt ${attempt} failed. Re-syncing signal...`)
  );

  onProgress("Reconstructing decayed data loop. Please wait for signal stabilization (1-3 min)...");

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    try {
      operation = await withRetry(
        () => ai.operations.getVideosOperation({ operation: operation }),
        (attempt) => onProgress(`Pattern stabilization failed (attempt ${attempt}). Maintaining link...`)
      );
      
      if (operation.error) {
        const opErrorMsg = String(operation.error.message || '');
        throw new Error(`Archive Error: ${opErrorMsg}`);
      }
      
      onProgress("Repairing fragmented voxels... The ghost is manifesting.");
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found")) {
         onProgress("Archive connection lost. Re-authenticating terminal...");
         if (typeof aistudio !== 'undefined') {
           await aistudio.openSelectKey();
         }
         throw error;
      }
      throw error;
    }
  }

  if (operation.error) {
    const errorMsg = String(operation.error.message || '');
    throw new Error(`Data Retrieval Aborted: ${errorMsg}`);
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) {
    throw new Error("VOID_RECON_REJECTED: No signal detected.");
  }

  onProgress("Streaming reconstructed memory loop...");
  const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  if (!videoResponse.ok) {
    throw new Error(`Network failure during download: ${videoResponse.statusText}`);
  }
  const blob = await videoResponse.blob();
  return URL.createObjectURL(blob);
};
