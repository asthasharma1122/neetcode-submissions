class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {

        let seen={}
        let duplicates=[]

        for(let i=0;i<nums.length;i++){
            if(nums[i] in seen){
                duplicates.push(nums[i])
                return true
            }
            else{
                seen[nums[i]]=true
            }
        }
        return false
    }


}
