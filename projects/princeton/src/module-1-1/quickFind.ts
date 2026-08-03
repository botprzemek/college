export const create = (size: number): ReadonlyArray<number> =>
    Array.from({ length: size }, (_, index) => index);

export const find =
    (p: number, q: number) =>
    (array: ReadonlyArray<number>): boolean =>
        array[p] === array[q];

export const union =
    (p: number, q: number) =>
    (array: ReadonlyArray<number>): ReadonlyArray<number> => {
        const pValue = array[p]!;
        const qValue = array[q]!;

        if (pValue === qValue) {
            return array;
        }

        return array.map((value) => {
            if (value !== pValue) {
                return value;
            }

            return qValue;
        });
    };
