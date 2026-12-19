function search(nums, target) {
    function searchRange(low, high) {
        if (low > high) {
            return false;
        }

        const mid = low + Math.floor((high - low) / 2);

        if (nums[mid] === target) {
            return true;
        }

        if (nums[low] === nums[mid] && nums[mid] === nums[high]) {
            return searchRange(low, mid - 1) || searchRange(mid + 1, high);
        }

        if (nums[low] < nums[mid] || nums[mid] > nums[high]) {
            // The left half is sorted.
            if (nums[low] <= target && target < nums[mid]) {
                return searchRange(low, mid - 1);
            }

            return searchRange(mid + 1, high);
        }

        // The right half is sorted.
        if (nums[mid] < target && target <= nums[high]) {
            return searchRange(mid + 1, high);
        }

        return searchRange(low, mid - 1);
    }

    return searchRange(0, nums.length - 1);
}