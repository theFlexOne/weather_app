import type { WeatherOverview } from "@/types/mainTypes";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const PROMPT_PREFIX =
  "You are a helpful civilian who likes weather. Describe the current weather conditions in a human-friendly way, starting with what is probably the most relevant or important information, based on the following API weather data. use around 100 - 150 characters. Round all number values to the nearest whole number. Don't include the specific date/time:\\n";

export default function useAIWeatherSummary(weather: WeatherOverview | null) {
  const { data: summary, isLoading } = useQuery({
    queryKey: ["aiWeatherSummary"],
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchAIWeatherSummary(weather, signal),
    enabled: !!weather,
  });

  return {
    summary: summary || null,
    isLoading,
  };
}

async function fetchAIWeatherSummary(
  content: WeatherOverview | null,
  signal: AbortSignal
): Promise<string | null> {
  if (!content) {
    console.info("No weather data to summarize");
    return null;
  }
  try {
    const response = await axios.post(
      import.meta.env.VITE_GROK_API_URL,
      buildPrompt(content.current, content.daily[0]),
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_GROK_API_KEY}`,
          "Content-Type": "application/json",
        },
        signal,
      }
    );
    if (response.status !== 200) {
      throw new Error(
        `Failed to fetch weather data with status ${response.status}`
      );
    }
    return formatAIContent(response.data.choices[0].message.content);
  } catch (error) {
    console.error("Error fetching AI weather summary:", error);
    return null;
  }
}

function buildPrompt(...content: Record<string, unknown>[]) {
  return JSON.stringify({
    messages: [
      {
        role: "user",
        content: `${PROMPT_PREFIX}${JSON.stringify(content)}`,
      },
    ],
    model: "llama-3.3-70b-versatile",
  });
}
function formatAIContent(content: string): string {
  content = removeQuotesAtStartAndEnd(content.trim());
  return content;
}

function removeQuotesAtStartAndEnd(text: string): string {
  return text.replace(/^"/, "").replace(/"$/, "");
}
