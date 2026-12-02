class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if(nums.length == 0) return 0;
        if(nums.length == 1) return nums[0];
       return Math.max(this.helper(nums.slice(0, nums.length - 1)), 
        this.helper(nums.slice(1, nums.length)));
    }

    helper(nums){
        let cur = 0;
        let prev = 0;
        let prev2 = 0;

        for(let num of nums){
            // on skip, prev2 and prev turn out to be the same value
            // take maximum of last value, or current number +2 values ago
            cur = Math.max(prev, num + prev2);
            prev2 = prev;
            prev = cur;
        }
        return cur;
    }
}
