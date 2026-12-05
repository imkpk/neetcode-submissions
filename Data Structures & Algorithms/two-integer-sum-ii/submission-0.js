class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    //index1 < index2
    // index1 !== index2 
    // index1 + index2 === sum
    twoSum(numbers, target) { 

        let left = 0;
        let right = numbers.length - 1;

        while(left < right){  // index1 < index2 

            const sum = numbers[left] + numbers[right];

            if(sum === target){  // index1 + index2 === sum
               return [left + 1, right + 1];           
               
            }else if(sum < target){
                left++;
            }else{
                right--;
            }
        }
    }
}
