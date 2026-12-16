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
        // const sortedS= s.split('').sort().join('')
        // const sortedT= t.split('').sort().join('')
        // return sortedS === sortedT;
        const count = new Map();

        for (const char of s) {
            count.set(char, (count.get(char) || 0) + 1);
        }

        for (const char of t) {
            if (!count.has(char)) {
                return false;
            }
            count.set(char, count.get(char) - 1); //decrease it by 1
            if (count.get(char) < 0) return false;
        }
        return true;
    }
}
