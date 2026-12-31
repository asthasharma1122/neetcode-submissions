class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {  
        let left=0;
        let right=nums.length-1;
        let seen={};
        for(let i=left;i<=right;i++){
       
            let difference = target-nums[i]
            if(difference in seen){
                return [seen[difference],i]
            }
            else{
                seen[nums[i]]=i
            }

        }
        return [];
  
}
}
