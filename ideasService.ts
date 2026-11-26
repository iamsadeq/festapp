// Gathering ideas for each festival.
// The original prototype generated these with Gemini; this public build uses a
// built-in list instead, so it runs with no API key and nothing secret ships to the browser.

type Idea = { title: string; description: string };

const IDEAS_BY_TAG: Record<string, Idea> = {
  techno: { title: 'Sunrise Set Circle', description: 'Meet by the main stage after the last set and walk to catch the sunrise together.' },
  nightlife: { title: 'Front Row Crew', description: 'Pick a headliner, meet an hour early and hold a spot near the stage as a group.' },
  jazz: { title: 'Late-Night Jam Corner', description: 'Bring an instrument or just your ears for an open jam after the evening concerts.' },
  coffee: { title: 'Cupping Club', description: 'Taste three roasters side by side and vote for the crowd favourite.' },
  gourmet: { title: 'Street Food Crawl', description: 'Split into small groups, try one stall each and share bites at a meeting point.' },
  exhibition: { title: 'Sketch Walk', description: 'Bring a notebook and sketch the installations together, then swap drawings.' },
  workshop: { title: 'Workshop Buddies', description: 'Join a hands-on workshop as a group, then compare what everyone made.' },
  adventure: { title: 'Valley Sunset Hike', description: 'A short group hike to the best viewpoint before the evening programme.' },
};

const FALLBACK: Idea = { title: 'Fan Meetup', description: 'Connect with others who love this vibe at a set spot each evening.' };

export const suggestGatheringIdea = async (_festivalName: string, festivalTags: string[]): Promise<Idea> => {
  const tag = festivalTags.map((t) => t.toLowerCase()).find((t) => IDEAS_BY_TAG[t]);
  // Small delay keeps the original "thinking" animation in the UI.
  await new Promise((r) => setTimeout(r, 450));
  return tag ? IDEAS_BY_TAG[tag] : FALLBACK;
};
