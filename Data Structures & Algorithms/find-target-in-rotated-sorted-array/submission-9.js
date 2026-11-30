class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l = 0
        let right = nums.length - 1
        while(l <= right){
            let mid = Math.floor((l+right)/2)
            if(nums[mid] == target){
                return mid
            }

            if(nums[l] <= nums[mid]){
                if(nums[l] <= target && target < nums[mid]){
                    right = mid - 1
                }else{
                    l = mid + 1
                }
            }else{
                if(nums[mid] < target && target <= nums[right]){
                    l = mid + 1
                }else{
                    right = mid -1
                }
            }
        }
        return -1
    }
}
