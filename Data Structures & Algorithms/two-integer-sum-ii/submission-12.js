class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const map = {};
        for (let i = 0; i < numbers.length; i++) {
            const n = numbers[i];
            map[n] = i;
        }

        for (let i = 0; i < numbers.length; i++) {
            const n = numbers[i];

            if ((target - n) in map && map[target - n] !== i) {
                return [i + 1, map[target - n] + 1]
            }
        }

        return [];
    }
}
