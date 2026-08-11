export const sort = <T = number>(array: ReadonlyArray<T>): ReadonlyArray<T> => {
    const data = [...array];

    for (let i = 0; i < data.length; i++) {
        let min = i;

        for (let j = i + 1; j < data.length; j++) {
            if (data[j]! < data[min]!) {
                min = j;
            }
        }

        if (min !== i) {
            const temp = data[i]!;
            data[i] = data[min]!;
            data[min] = temp;
        }
    }

    return data;
};
