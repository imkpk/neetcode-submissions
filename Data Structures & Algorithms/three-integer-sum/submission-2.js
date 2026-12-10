class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        const count = new Map();

        for (let num of nums) {
            count.set(num, (count.get(num) || 0) + 1);
        }
   

    /*        for(let i=0; i<nums.length; i++){

            for(let j= i+1; j<nums.length; j++){

                for(let k= j+1; k<nums.length; k++){

                    // const sum = nums[i]+nums[j]+nums[k];
                    if(nums[i]+nums[j]+nums[k] === 0){
                        const triplet = [nums[i], nums[j], nums[k]]

                        const key = JSON.stringify(triplet);

                        // if(!seen.has(key)){
                        //     seen.add(key);
                        //     result.push(triplet)
                        // }
                        seen.add(key)
                        

                    }
                    
                }
                 
            
            }
            
        }        
        
    */
      

        const res = [];
        for (let i = 0; i < nums.length; i++) {
            count.set(nums[i], count.get(nums[i]) - 1);

            if (i > 0 && nums[i] === nums[i - 1]) continue;

            for (let j = i + 1; j < nums.length; j++) {
                count.set(nums[j], count.get(nums[j]) - 1);
                if (j > i + 1 && nums[j] === nums[j - 1]) continue;

                const target = -(nums[i] + nums[j]);
                if (count.get(target) > 0) {
                    res.push([nums[i], nums[j], target]);
                }
            }

            for (let j = i + 1; j < nums.length; j++) {
                count.set(nums[j], count.get(nums[j]) + 1);
            }

        }
        return res;    
    
    }
}
