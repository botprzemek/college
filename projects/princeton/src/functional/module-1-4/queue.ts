import {
    createNode,
    createLinkedList,
    append,
    type LinkedList,
    removeHead,
} from "~/functional/module-1-4/linkedList";

interface Queue<T> {
    list: LinkedList<T>;
}

export const createQueue = <T>(
    list: LinkedList<T> = createLinkedList(),
): Queue<T> =>
    ({
        list,
    }) satisfies Queue<T>;

export const enqueue =
    <T>(data: T) =>
    (queue: Queue<T>): Queue<T> => {
        const node = createNode(data);
        const list = append(node)(queue.list);

        return createQueue(list);
    };

export const dequeue = <T>(queue: Queue<T>): Queue<T> => {
    const list = removeHead(queue.list);

    return createQueue(list);
};
