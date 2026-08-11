export const sort = <T = number>(array: ReadonlyArray<T>): ReadonlyArray<T> => {
    const data = [...array];

    for (let i = 0; i < data.length; i++) {
        for (let j = i; j > 0; j--) {
            if (data[j]! < data[j - 1]!) {
                const temp = data[j]!;
                data[j] = data[j - 1]!;
                data[j - 1] = temp;
            }
        }
    }

    return data;
};
