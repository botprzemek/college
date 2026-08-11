import {
    createNode,
    createLinkedList,
    append,
    preappend,
    type LinkedList,
    removeTail,
    removeHead,
} from "~/functional/module-1-4/linkedList";
import { pipe } from "~/functional/shared";

import { expect } from "chai";

describe("Functional Linked List Implementation", () => {
    let initial: LinkedList<number>;

    beforeEach(() => {
        initial = createLinkedList(createNode(10));
    });

    describe("createNode()", () => {
        it("should create a node with data and default null next pointer", () => {
            const node = createNode(42);

            expect(node).to.deep.equal({
                data: 42,
                next: null,
            });
        });
    });

    describe("createLinkedList()", () => {
        it("should create a linked list with head pointer", () => {
            const node = createNode(5);
            const list = createLinkedList(node);

            expect(list.head).to.equal(node);
            expect(list.head?.data).to.equal(5);
        });
    });

    describe("append()", () => {
        it("should append a new node to an empty list", () => {
            const emptyList = createLinkedList<number>(null);
            const newNode = createNode(20);
            const result = append(newNode)(emptyList);

            expect(result.head?.data).to.equal(20);
            expect(result.head?.next).to.be.null;
        });

        it("should append a new node to the end of an existing list", () => {
            const newNode = createNode(20);
            const updatedList = append(newNode)(initial);

            expect(updatedList.head?.data).to.equal(10);
            expect(updatedList.head?.next?.data).to.equal(20);
            expect(updatedList.head?.next?.next).to.be.null;
        });

        it("should handle multiple sequential appends via pipe", () => {
            const resultList = pipe(
                initial,
                append(createNode(20)),
                append(createNode(30)),
            );

            expect(resultList.head?.data).to.equal(10);
            expect(resultList.head?.next?.data).to.equal(20);
            expect(resultList.head?.next?.next?.data).to.equal(30);
            expect(resultList.head?.next?.next?.next).to.be.null;
        });
    });

    describe("preappend()", () => {
        it("should prepend a new node to the front of the list", () => {
            const newNode = createNode(5);
            const updatedList = preappend(newNode)(initial);

            expect(updatedList.head?.data).to.equal(5);
            expect(updatedList.head?.next?.data).to.equal(10);
            expect(updatedList.head?.next?.next).to.be.null;
        });
    });

    describe("removeHead()", () => {
        it("should handle removing from an empty list gracefully", () => {
            const emptyList = createLinkedList<number>(null);
            const result = removeHead(emptyList);

            expect(result.head).to.be.null;
        });

        it("should remove a node at the head index", () => {
            const list = pipe(
                createLinkedList(createNode(10)),
                append(createNode(20)),
                append(createNode(30)),
            );

            const result = removeHead(list);

            expect(result.head?.data).to.equal(20);
            expect(result.head?.next?.data).to.equal(30);
            expect(result.head?.next?.next).to.be.null;
        });
    });

    describe("removeTail()", () => {
        it("should handle removing from an empty list gracefully", () => {
            const emptyList = createLinkedList<number>(null);
            const result = removeTail(emptyList);

            expect(result.head).to.be.null;
        });

        it("should remove a node at the tail index", () => {
            const list = pipe(
                createLinkedList(createNode(10)),
                append(createNode(20)),
                append(createNode(30)),
            );

            const result = removeTail(list);

            expect(result.head?.data).to.equal(10);
            expect(result.head?.next?.data).to.equal(20);
            expect(result.head?.next?.next).to.be.null;
        });
    });

    describe("Immutability & Pure FP Behavior", () => {
        it("should NOT mutate the original list when appending", () => {
            const newNode = createNode(20);
            append(newNode)(initial);

            expect(initial.head?.data).to.equal(10);
            expect(initial.head?.next).to.be.null;
        });

        it("should return a completely new list reference on operation", () => {
            const newNode = createNode(20);
            const updatedList = append(newNode)(initial);

            expect(updatedList).to.not.equal(initial);
            expect(updatedList.head).to.not.equal(initial.head);
        });
    });

    describe("[Symbol.iterator]", () => {
        it("should allow iterating over an empty list without yielding values", () => {
            const emptyList = createLinkedList<number>(null);
            const values: number[] = [];

            for (const val of emptyList) {
                values.push(val);
            }

            expect(values).to.deep.equal([]);
        });

        it("should allow iterating over a populated list using a for...of loop", () => {
            const list = pipe(
                createLinkedList(createNode(10)),
                append(createNode(20)),
                append(createNode(30)),
            );

            const values: number[] = [];
            for (const val of list) {
                values.push(val);
            }

            expect(values).to.deep.equal([10, 20, 30]);
        });

        it("should support the spread operator to convert the list into an array", () => {
            const list = pipe(
                createLinkedList(createNode(5)),
                append(createNode(15)),
                append(createNode(25)),
            );

            const arrayRepresentation = [...list];

            expect(arrayRepresentation).to.deep.equal([5, 15, 25]);
        });
    });
});
