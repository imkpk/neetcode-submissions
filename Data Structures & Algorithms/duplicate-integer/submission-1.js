class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const result= new Set()

        for(let n of nums){

            if(result.has(n)){
                return true;
            }
            result.add(n)
        }
        return false;

    }
}
