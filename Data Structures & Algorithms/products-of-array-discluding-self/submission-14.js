class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const pre = [];
        const post = [];

        for (let i = 0; i < nums.length; i++) {
            if ((i - 1) in pre) {
                pre.push(pre.at(-1) * nums[i])
            } else {
                pre.push(nums[i])
            }
        }


        for (let i = nums.length - 1; i >= 0; i--) {
            // console.log(post, i)
            if (post.at(0) !== undefined) {
                post.unshift(post[0] * nums[i])
            } else {
                post.unshift(nums[i])
            }
        }

        const res = [];
        // console.log(pre, post)
        for (let i = 0; i < nums.length; i++) {
            res.push((pre[i - 1] ?? 1) * (post[i + 1] ?? 1))
        }

        return res;

    }
}

