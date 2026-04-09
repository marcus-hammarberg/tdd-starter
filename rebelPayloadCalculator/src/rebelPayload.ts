import type { PayloadResult } from "./rebelTypes.js";

export interface SWAPIClient {
  getCharacters(characterIds: number[]): Promise<Character[]>;
}

export type Character = {
  id: number;
  mass: string;
};

export class RealSWAPIClient implements SWAPIClient {
  public async getCharacters(characterIds: number[]): Promise<Character[]> {
    // Get the data for all characters
    const results = await Promise.allSettled(
      characterIds.map((id) =>
        fetch(`https://swapi.info/api/people/${id}`).then((r) => {
          if (!r.ok) throw new Error(`Not found: ${id}`);
          return r.json();
        }),
      ),
    );

    // Only consider fulfilled promises and the value from each result
    const characters = results
      .filter((res) => res.status === "fulfilled")
      .map((res) => res.value);

    return characters;
  }
}
/**
 * Calculates the total weight of a characters with the given ids
 * @param characterIds - a list of ids from the SWAPI API
 * @returns PayloadResult
 */
export async function calculateRebelPayload(
  characterIds: number[],
  apiClient: SWAPIClient,
): Promise<PayloadResult> {
  // Get characters from api
  const characters = await apiClient.getCharacters(characterIds);

  // make the calculations
  let totalKg = 0;
  let unknownCount = 0;
  let foundCount = 0;

  for (const c of characters) {
    foundCount++;

    if (c.mass === "unknown") {
      unknownCount++;
    } else {
      const mass = parseFloat(c.mass.replace(",", ""));
      totalKg += mass;
    }
  }

  return { totalKg, unknownCount, foundCount };
}
