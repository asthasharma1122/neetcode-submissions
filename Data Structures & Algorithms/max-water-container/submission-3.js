class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left=0;
        let right=heights.length-1;
        let max=0;
            
        while (left < right)
        {
            let area=(right-left)*Math.min(heights[left],heights[right])
                    max = Math.max(max, area);
            if(heights[left]>heights[right]){
                right--;
            }
            else{
            left++;
            }
    
            
            
        }
  return max;
    }
}
