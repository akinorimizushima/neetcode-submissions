class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }
        let smap = {}
        for (const sc of s) {
            smap[sc] = sc in smap ? smap[sc] + 1 : 1;
        }

        let tmap = {}
        for (const tc of t) {
            tmap[tc] = tc in tmap ? tmap[tc] + 1 : 1;
        }

        for (const [key, val] of Object.entries(tmap)) {
            if (smap[key] !== val) {
                return false;
            }
        }

        return true;
    }
}
