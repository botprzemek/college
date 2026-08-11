export type Node<T> = {
    data: T;
    next: Node<T> | null;
};

export const createNode = <T>(data: T, next: Node<T> | null = null) =>
    ({ data, next }) satisfies Node<T>;

export type LinkedList<T> = {
    head: Node<T> | null;
    [Symbol.iterator](): Iterator<T>;
};

export const createLinkedList = <T>(head: Node<T> | null = null) =>
    ({
        head,
        *[Symbol.iterator](): IterableIterator<T> {
            let current = head;

            while (current) {
                yield current.data;
                current = current.next;
            }
        },
    }) satisfies LinkedList<T>;

export const append =
    <T>(node: Node<T>) =>
    (list: LinkedList<T>): LinkedList<T> => {
        if (!list.head) {
            return createLinkedList(node);
        }

        const head = createNode(list.head.data);
        let current = head;
        let old = list.head.next;

        while (old) {
            current.next = createNode(old.data);
            current = current.next;
            old = old.next;
        }

        current.next = createNode(node.data, node.next);

        return createLinkedList(head);
    };

export const preappend =
    <T>(node: Node<T>) =>
    (list: LinkedList<T>): LinkedList<T> => {
        let current = createNode(node.data, list.head);

        return createLinkedList(current);
    };

export const removeHead = <T>(list: LinkedList<T>): LinkedList<T> => {
    if (!list.head) {
        return createLinkedList(null);
    }
    return createLinkedList(list.head.next);
};

export const removeTail = <T>(list: LinkedList<T>): LinkedList<T> => {
    if (!list.head) {
        return createLinkedList(null);
    }

    if (!list.head.next) {
        return createLinkedList(null);
    }

    const head = createNode(list.head.data);
    let current = head;
    let old = list.head.next;

    while (old && old.next) {
        current.next = createNode(old.data);
        current = current.next;
        old = old.next;
    }

    return createLinkedList(head);
};
