import {describe, it, expect} from "vitest";
import { calculateRebelPayload, type Character, type SWAPIClient } from "./rebelPayload.ts";

class FakeSwapiClient implements SWAPIClient {
  public characters: Character[] = [];

  public getCharacters(characterIds: number[]): Promise<Character[]> {
    const chars =  this.characters.filter(a => characterIds.includes(a.id));
    return Promise.resolve(chars);
  }
}

describe("Rebel Capacity Calculator unit tests", () => {
  it("makes no calculations for empty list", async () => {
    // arrange
    const fakeClient = new FakeSwapiClient();
    fakeClient.characters = [{id: 1, mass: "13.0"}]

    // act
    const result = await calculateRebelPayload([], fakeClient);

    // assert
    expect(result).toStrictEqual({ totalKg: 0, unknownCount: 0, foundCount: 0 })
  });
  it("makes calculations for 1 id", async () => {
    // arrange
    const fakeClient = new FakeSwapiClient();
    fakeClient.characters = [{id: 1, mass: "13.2"}]

    // act
    const result = await calculateRebelPayload([1], fakeClient);

    // assert
    expect(result).toStrictEqual({ totalKg: 13.2, unknownCount: 0, foundCount: 1 })
  });

  it("makes calculations for 2 ids", async () => {
    // arrange
    const fakeClient = new FakeSwapiClient();
    fakeClient.characters = [{id: 1, mass: "13.2"}, {id: 3, mass: "13.2"}]

    // act
    const result = await calculateRebelPayload([1, 3], fakeClient);

    // assert
    expect(result).toStrictEqual({ totalKg: 26.4, unknownCount: 0, foundCount: 2 })
  });
  it("makes calculations for 2 ids, one none existing", async () => {
    // arrange
    const fakeClient = new FakeSwapiClient();
    fakeClient.characters = [{id: 1, mass: "13.2"}, {id: 3, mass: "13.2"}]

    // act
    const result = await calculateRebelPayload([1, 2, 3], fakeClient);

    // assert
    expect(result).toStrictEqual({ totalKg: 26.4, unknownCount: 0, foundCount: 2 })
  });

  it("makes calculations for 2 ids, one with unknown mass", async () => {
    // arrange
    const fakeClient = new FakeSwapiClient();
    fakeClient.characters = [{id: 1, mass: "13.2"}, {id: 2, mass: "unknown"}, {id: 3, mass: "13.2"}]

    // act
    const result = await calculateRebelPayload([1, 2, 3], fakeClient);

    // assert
    expect(result).toStrictEqual({ totalKg: 26.4, unknownCount: 1, foundCount: 3 })
  });
})