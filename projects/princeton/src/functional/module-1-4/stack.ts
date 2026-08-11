import {
    createNode,
    createLinkedList,
    append,
    removeTail,
    type LinkedList,
} from "~/functional/module-1-4/linkedList";

interface Stack<T> {
    list: LinkedList<T>;
}

export const createStack = <T>(
    list: LinkedList<T> = createLinkedList(),
): Stack<T> =>
    ({
        list,
    }) satisfies Stack<T>;

export const push =
    <T>(data: T) =>
    (stack: Stack<T>): Stack<T> => {
        const node = createNode(data);
        const list = append(node)(stack.list);

        return createStack(list);
    };

export const pop = <T>(stack: Stack<T>): Stack<T> => {
    const list = removeTail(stack.list);

    return createStack(list);
};

export const isEmpty = <T>(stack: Stack<T>): boolean => !stack.list.head;
