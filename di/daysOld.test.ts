import {describe, it, expect} from "vitest";
import { daysOldHardDependency, daysOld } from "./daysOld.js";

describe("Days old - with hardcoded date", () => {
  it("calculates day old - unstable (fails each new date) with dependency hardcoded in function", () => {
    // arrange
    const birthDate = new Date(1972,10,9);

    // act
    const daysResult = daysOldHardDependency(birthDate);

    // assert
    expect(daysResult).toBe(19509);
  });

  it("calculates day old - stable with dependency injected", () => {
    // arrange
    const birthDate = new Date(1972,10,9);
    const now = new Date(2026, 4, 9);

    // act
    const daysResult = daysOld(birthDate, now);

    // assert
    expect(daysResult).toBe(19539);
  });
});