import { expect } from "chai";
import { createStack, push, pop, isEmpty } from "~/functional/module-1-4/stack";
import { pipe } from "~/functional/shared";

describe("Functional Stack Implementation", () => {
    describe("createStack()", () => {
        it("should create an empty stack by default", () => {
            const stack = createStack<number>();
            expect(isEmpty(stack)).to.be.true;
            expect(stack.list.head).to.be.null;
        });
    });

    describe("push() & isEmpty()", () => {
        it("should add elements to the stack and not be empty", () => {
            const stack = createStack<number>();
            const s1 = push(10)(stack);

            expect(isEmpty(s1)).to.be.false;
            expect(s1.list.head?.data).to.equal(10);
        });

        it("should maintain stack order on multiple pushes", () => {
            const stack = createStack<number>();
            const resultStack = pipe(stack, push(10), push(20), push(30));

            const values = [...resultStack.list];
            expect(values).to.deep.equal([10, 20, 30]);
        });
    });

    describe("pop()", () => {
        it("should remove elements according to stack behavior", () => {
            const resultStack = pipe(
                createStack<number>(),
                push(10),
                push(20),
                push(30),
                pop,
            );

            const values = [...resultStack.list];
            expect(values).to.deep.equal([10, 20]);
        });

        it("should handle popping from an empty stack gracefully", () => {
            const stack = createStack<number>();
            const s1 = pop(stack);

            expect(isEmpty(s1)).to.be.true;
            expect(s1.list.head).to.be.null;
        });

        it("should handle popping until the stack is empty", () => {
            const s1 = pipe(createStack<number>(), push(10), push(20));

            const s2 = pop(s1);
            const s3 = pop(s2);

            expect(isEmpty(s3)).to.be.true;
        });
    });

    describe("Immutability & Pure FP Behavior", () => {
        it("should return a new stack reference without mutating the original", () => {
            const s1 = createStack<number>();
            const s2 = push(10)(s1);

            expect(s1).to.not.equal(s2);
            expect(isEmpty(s1)).to.be.true;
            expect(isEmpty(s2)).to.be.false;
        });
    });
});
