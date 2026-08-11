export const create = (size: number): ReadonlyArray<number> =>
    Array.from({ length: size }, (_, index) => index);

export const root =
    (index: number) =>
    (array: ReadonlyArray<number>): number => {
        while (index !== array[index]) {
            index = array[index]!;
        }

        return index;
    };

export const find =
    (p: number, q: number) =>
    (array: ReadonlyArray<number>): boolean =>
        root(p)(array) === root(q)(array);

export const union =
    (p: number, q: number) =>
    (array: ReadonlyArray<number>): ReadonlyArray<number> => {
        const pRoot = root(p)(array);
        const qRoot = root(q)(array);

        if (pRoot === qRoot) {
            return array;
        }

        return array.map((value, index) => {
            if (index !== pRoot) {
                return value;
            }

            return qRoot;
        });
    };
