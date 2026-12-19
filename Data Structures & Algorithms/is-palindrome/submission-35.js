class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let l = 0;
        let r = s.length - 1;

        const ignores = new Set([
            '.', " ", "?", "'", ",", ":", "!", "]"
        ]);

        const lowed = s.toLowerCase();

        while (l < r) {
            const lc = lowed[l];
            const rc = lowed[r];
            if (ignores.has(lc)) {
                l++;
                continue;
            }

            if (ignores.has(rc)) {
                r--;
                continue;
            }

            if (lc !== rc) {
                return false;
            }
            
            l++;
            r--;

        }

        return true;
    }
}
