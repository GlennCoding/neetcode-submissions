class DynamicArray {
    arr: Array<any>;
    arr_capacity: number;
    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity: number) {
        this.arr = []
        this.arr_capacity = capacity;
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i: number): number {
        return this.arr[i]
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i: number, n: number): void {
        this.arr[i] = n
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n: number): void {
        if (this.arr.length === this.arr_capacity) {
            this.resize();
        }
        this.arr.push(n);
    }

    /**
     * @returns {number}
     */
    popback(): number {
        const n = this.arr.pop();
        return n;
    }

    /**
     * @returns {void}
     */
    resize(): void {
        this.arr_capacity = this.arr_capacity * 2;
    }

    /**
     * @returns {number}
     */
    getSize(): number {
        return this.arr.length;
    }

    /**
     * @returns {number}
     */
    getCapacity(): number {
        return this.arr_capacity;
    }
}
