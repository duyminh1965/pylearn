// lib/openai.ts
import { GoogleGenAI } from "@google/genai";
//import OpenAI from "openai";
//import Anthropic from "@anthropic-ai/sdk";

// Initialize OpenAI API
/* export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
}); */

// Initialize Qwen API
/* export const qwen = new OpenAI({
  apiKey: process.env.DASHSCOPE_API_KEY,
  baseURL: "https://ws-4ddqlwlkvsjowi0e.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1",//"https://dashscope-intl.aliyuncs.com/compatible-mode/v1" 
}); */

//-------

// 1. Point to the Anthropic-compatible endpoint
/* export const anthropicQwen = new Anthropic({
  apiKey: process.env.DASHSCOPE_API_KEY,
  baseURL: "https://ws-4ddqlwlkvsjowi0e.ap-southeast-1.maas.aliyuncs.com/apps/anthropic",            
}); */

/* export const anthropicQwen1 = new Anthropic({
  apiKey: process.env.DASHSCOPE_API_KEY,
  baseURL:"https://ws-4ddqlwlkvsjowi0e.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1",            
});

// deepseek
export const deepseek = new OpenAI({
        baseURL: 'https://api.deepseek.com',
        apiKey: process.env.DEEPSEEK_API_KEY,
});
 */
// Initialize Gemini API
export const geminiai =  new GoogleGenAI({ 
    apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY! 
});

/* export const anthropic = new Anthropic({ 
    apiKey: process.env.ANTHROPIC_API_KEY! 
}); */

//*--client = anthropic.Anthropic(
//    api_key="my_api_key", # Hoặc tự động lấy từ ANTHROPIC_API_KEY
//)