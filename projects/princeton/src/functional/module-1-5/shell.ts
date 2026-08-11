export const sort = <T = number>(array: ReadonlyArray<T>): ReadonlyArray<T> => {
    const data = [...array];

    let jump = 1;

    while (jump < data.length / 3) {
        jump = 3 * jump + 1;
    }

    while (jump >= 1) {
        for (let i = jump; i < data.length; i++) {
            for (
                let j = i;
                j >= jump && data[j]! < data[j - jump]!;
                j -= jump
            ) {
                const temp = data[j]!;
                data[j] = data[j - jump]!;
                data[j - jump] = temp;
            }
        }

        jump = Math.floor(jump / 3);
    }

    return data;
};
