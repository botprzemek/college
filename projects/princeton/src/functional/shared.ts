export const pipe = <T>(initial: T, ...methods: Array<(arg: T) => T>): T =>
    methods.reduce((accumulator, method) => method(accumulator), initial);
