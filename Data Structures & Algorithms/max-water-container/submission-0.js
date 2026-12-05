class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left =0, right = heights.length-1;

        let maxxArea=0; 

        while(left<right){
            const height = Math.min(heights[left], heights[right]);
            const width = right-left;
            maxxArea = Math.max(maxxArea, height*width);

            if(heights[left]<heights[right]){
                left ++
            }else{
                right --;
            }
        }
       return maxxArea;
    }
     
}
