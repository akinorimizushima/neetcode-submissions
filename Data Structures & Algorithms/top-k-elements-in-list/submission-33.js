class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const bucket = Array.from({ length: Math.max(...nums) + 1 }).fill([]);
        const m = {};
        for (const n of nums) {
            m[n] = n in m ? m[n] + 1 : 1;
        }

        for (const [key, v] of Object.entries(m)) {
            bucket[v] = v in bucket ? [...bucket[v], key] : [key]
        }

        let res = [];

        for (let i = bucket.length - 1; i !== 0; i--) {
            if (bucket[i]) {
                res.push(...bucket[i])
            }

            if (res.length === k) {
                return res.map(v => parseInt(v, 10));
            }
            
        }

        return res;
    }
}
