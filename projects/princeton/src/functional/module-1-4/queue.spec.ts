import { expect } from "chai";
import { createQueue, enqueue, dequeue } from "~/functional/module-1-4/queue";
import { pipe } from "~/functional/shared";

describe("Functional Queue Implementation", () => {
    describe("createQueue()", () => {
        it("should create an empty queue by default", () => {
            const queue = createQueue<number>();
            expect(queue.list.head).to.be.null;
        });
    });

    describe("enqueue()", () => {
        it("should add elements to the queue", () => {
            const queue = createQueue<number>();
            const q1 = enqueue(10)(queue);

            expect(q1.list.head?.data).to.equal(10);
        });

        it("should maintain FIFO order on multiple enqueues", () => {
            const resultQueue = pipe(
                createQueue<number>(),
                enqueue(10),
                enqueue(20),
                enqueue(30),
            );

            const values = [...resultQueue.list];
            expect(values).to.deep.equal([10, 20, 30]);
        });
    });

    describe("dequeue()", () => {
        it("should remove the first inserted element (FIFO)", () => {
            const resultQueue = pipe(
                createQueue<number>(),
                enqueue(10),
                enqueue(20),
                enqueue(30),
                dequeue,
            );

            const values = [...resultQueue.list];
            expect(values).to.deep.equal([20, 30]);
        });

        it("should handle dequeuing from an empty queue gracefully", () => {
            const queue = createQueue<number>();
            const q1 = dequeue(queue);

            expect(q1.list.head).to.be.null;
        });

        it("should handle dequeuing until the queue is empty", () => {
            const q1 = pipe(createQueue<number>(), enqueue(10), enqueue(20));

            const q2 = dequeue(q1);
            const q3 = dequeue(q2);

            expect(q3.list.head).to.be.null;
        });
    });

    describe("Immutability & Pure FP Behavior", () => {
        it("should return a new queue reference without mutating the original", () => {
            const q1 = createQueue<number>();
            const q2 = enqueue(10)(q1);

            expect(q1).to.not.equal(q2);
            expect(q1.list.head).to.be.null;
            expect(q2.list.head?.data).to.equal(10);
        });
    });
});
