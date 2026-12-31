
class Solution {
    twoSum(nums, target) {

        let seen = {};

        // Traverse the array from left to right
        for (let i = 0; i < nums.length; i++) {

            // Find the number needed to reach the target
            // difference is a NUMBER, not an index
            let difference = target - nums[i];

            // Check whether we have already encountered
            // the required number in our hash map
            if (difference in seen) {

                // seen[difference] gives the INDEX of the
                // previously stored number
                // i is the CURRENT index
                // Previous index comes first because we
                // traverse the array from left to right
                return [seen[difference], i];
            }

            // Store the current NUMBER as the key
            // and its INDEX as the value
            // Example: seen[2] = 0
            seen[nums[i]] = i;
        }

        // Return an empty array if no pair is found
        return [];
    }
}
