import { expect } from "chai";
import { sort } from "~/functional/module-1-5/selection";

describe("Selection Sort Implementation", () => {
    it("should sort an unsorted array of numbers in ascending order", () => {
        const input = [5, 2, 9, 1, 5, 6];
        const result = sort(input);

        expect(result).to.deep.equal([1, 2, 5, 5, 6, 9]);
    });

    it("should handle an already sorted array", () => {
        const input = [1, 2, 3, 4, 5];
        const result = sort(input);

        expect(result).to.deep.equal([1, 2, 3, 4, 5]);
    });

    it("should handle a reverse-sorted array", () => {
        const input = [5, 4, 3, 2, 1];
        const result = sort(input);

        expect(result).to.deep.equal([1, 2, 3, 4, 5]);
    });

    it("should handle an empty array", () => {
        const input: number[] = [];
        const result = sort(input);

        expect(result).to.deep.equal([]);
    });

    it("should handle an array with a single element", () => {
        const input = [42];
        const result = sort(input);

        expect(result).to.deep.equal([42]);
    });

    it("should NOT mutate the original ReadonlyArray (immutability check)", () => {
        const input = [3, 1, 4, 1, 5];
        const original = [...input];

        sort(input);

        expect(input).to.deep.equal(original);
    });
});
