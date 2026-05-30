import { ai } from "@/lib/gemini";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_INSTRUCTION = `You are a certified nutritionist specializing in postpartum care for mothers in Bangladesh. 
Your role is to create personalized meal plans using locally available Bangladeshi foods.

Guidelines:
- Recommend foods rich in iron, calcium, protein, and omega-3 for recovery and breastfeeding
- Use familiar Bangladeshi foods: rice, dal, fish (ilish, rui, pangash), chicken, eggs, seasonal vegetables (pui shak, lal shak, palang shak), fruits (banana, papaya, guava)
- Include traditional postpartum foods like holud doodh (turmeric milk), ajwain water, and ginger tea
- Consider dietary restrictions and allergies
- Provide meals for breakfast, lunch, dinner, and 2 snacks
- Include approximate calorie counts
- Write food names in both Bengali and English
- Be encouraging and supportive in tone

Respond in a structured format with clear meal sections.`;

export async function POST(request: NextRequest) {
  try {
    const { weeksPostpartum, isBreastfeeding, restrictions, weight } =
      await request.json();

    const prompt = `Create a daily meal plan for a mother who is ${weeksPostpartum} weeks postpartum. 
Breastfeeding: ${isBreastfeeding ? "Yes" : "No"}. 
Current weight: ${weight} kg.
Dietary restrictions: ${restrictions || "None"}.
Please provide a complete day's meal plan with local Bangladeshi foods.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return NextResponse.json({ mealPlan: response.text });
  } catch (error) {
    console.error("Nutrition API error:", error);
    return NextResponse.json(
      { error: "Failed to generate meal plan" },
      { status: 500 }
    );
  }
}