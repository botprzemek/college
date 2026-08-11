export type WeightedQuickUnionState = {
    readonly parent: ReadonlyArray<number>;
    readonly size: ReadonlyArray<number>;
};

export const create = (size: number): WeightedQuickUnionState => ({
    parent: Array.from({ length: size }, (_value, index) => index),
    size: Array.from({ length: size }, (_value, _index) => 1),
});

export const root =
    (index: number) =>
    (state: WeightedQuickUnionState): number => {
        while (index !== state.parent[index]) {
            index = state.parent[index]!;
        }

        return index;
    };

export const find =
    (p: number, q: number) =>
    (state: WeightedQuickUnionState): boolean =>
        root(p)(state) === root(q)(state);

export const union =
    (p: number, q: number) =>
    (state: WeightedQuickUnionState): WeightedQuickUnionState => {
        const pRoot = root(p)(state);
        const qRoot = root(q)(state);

        if (pRoot === qRoot) {
            return state;
        }

        const pSize = state.size[pRoot]!;
        const qSize = state.size[qRoot]!;

        if (pSize < qSize) {
            return {
                parent: state.parent.map((val, idx) =>
                    idx === pRoot ? qRoot : val,
                ),
                size: state.size.map((val, idx) =>
                    idx === qRoot ? val + pSize : val,
                ),
            };
        }

        return {
            parent: state.parent.map((val, idx) =>
                idx === qRoot ? pRoot : val,
            ),
            size: state.size.map((val, idx) =>
                idx === pRoot ? val + qSize : val,
            ),
        };
    };
