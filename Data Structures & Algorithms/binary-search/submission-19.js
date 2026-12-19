class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        const rec = (l, r) => {
            if (l > r) return -1;
            const m = l + Math.floor((r - l) / 2);
            if (nums[m] === target) {
                return m;
            }

            if (nums[m] > target) {
                return rec(l, m - 1)
            } else {
                return rec(m + 1, r)

            }


        }

        return rec(0, nums.length - 1);
    }

}
