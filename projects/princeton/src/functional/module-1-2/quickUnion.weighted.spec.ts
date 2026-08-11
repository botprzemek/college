import {
    create,
    find,
    union,
    type WeightedQuickUnionState,
} from "~/functional/module-1-2/quickUnion.weighted";
import { pipe } from "~/functional/shared";

import { expect } from "chai";

describe("Weighted Quick Union Algorithm", () => {
    let initial: WeightedQuickUnionState;

    beforeEach(() => {
        initial = create(5);
    });

    describe("find()", () => {
        it("should report an element is connected to itself", () => {
            expect(find(0, 0)(initial)).to.be.true;
            expect(find(3, 3)(initial)).to.be.true;
        });

        it("should report unconnected elements as false initially", () => {
            expect(find(0, 1)(initial)).to.be.false;
            expect(find(1, 4)(initial)).to.be.false;
        });
    });

    describe("union()", () => {
        it("should connect two unconnected elements", () => {
            const qf = union(0, 1)(initial);

            expect(find(0, 1)(qf)).to.be.true;
            expect(find(0, 2)(qf)).to.be.false;
        });

        it("should handle transitive connectivity (if A-B and B-C, then A-C)", () => {
            const qf = pipe(initial, union(0, 1), union(1, 2));

            expect(find(0, 2)(qf)).to.be.true;
            expect(find(0, 1)(qf)).to.be.true;
            expect(find(1, 2)(qf)).to.be.true;
            expect(find(0, 3)(qf)).to.be.false;
        });

        it("should update all elements in a merged component group", () => {
            const qfGrouped = pipe(initial, union(0, 1), union(2, 3));

            const qfMerged = union(1, 2)(qfGrouped);

            expect(find(0, 3)(qfMerged)).to.be.true;
            expect(find(1, 3)(qfMerged)).to.be.true;
            expect(find(0, 2)(qfMerged)).to.be.true;
            expect(find(0, 4)(qfMerged)).to.be.false;
        });

        it("should handle no-op when performing union on already connected elements", () => {
            const qf1 = union(0, 1)(initial);
            const qf2 = union(0, 1)(qf1);

            expect(qf2).to.deep.equal(qf1);
            expect(find(0, 1)(qf2)).to.be.true;
        });
    });

    describe("Immutability & Pure FP Behavior", () => {
        it("should NOT mutate the original QuickUnion instance after union", () => {
            const qfNext = union(0, 1)(initial);

            expect(find(0, 1)(initial)).to.be.false;
            expect(initial).to.deep.equal({
                parent: [0, 1, 2, 3, 4],
                size: [1, 1, 1, 1, 1],
            });

            expect(find(0, 1)(qfNext)).to.be.true;
            expect(qfNext).to.deep.equal({
                parent: [0, 0, 2, 3, 4],
                size: [2, 1, 1, 1, 1],
            });
            expect(initial).to.deep.equal({
                parent: [0, 1, 2, 3, 4],
                size: [1, 1, 1, 1, 1],
            });
        });

        it("should return a new QuickUnion instance on union", () => {
            const qfNext = union(0, 1)(initial);
            expect(qfNext).to.not.equal(initial);
        });
    });
});
