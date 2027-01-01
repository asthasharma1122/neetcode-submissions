class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let freq = {};

        // Count frequency
        for (let i = 0; i < nums.length; i++) {
            freq[nums[i]] = (freq[nums[i]] || 0) + 1;
        }

        // Convert object into an array
        let arr = Object.entries(freq);

        // Sort by frequency (descending)
        arr.sort((a, b) => b[1] - a[1]);

        // Return top K elements
        return arr.slice(0, k).map(pair => Number(pair[0]));
    }
}