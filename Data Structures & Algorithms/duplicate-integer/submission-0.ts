class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let checked_nums = []
        for (let i of nums) {
            if (checked_nums.includes(i)) return true
            checked_nums.push(i)
        }
        return false
    }
}
