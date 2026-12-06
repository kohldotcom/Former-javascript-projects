//leetcode 162
function findPeakElement(nums) {
    if (nums.length==1){return 0;};
    let low = 0;
	let high = nums.length-1;
	let middle = Math.ceil(low/2 + high/2);
	while (high-low > 1){
		if (nums[middle]>nums[middle+1] && nums[middle]>nums[middle-1]){return middle;};
		if (nums[middle] < nums[middle-1]){
			high = middle;
		} else {
			low = middle;
		};
		middle = Math.ceil(low/2 + high/2);
	};
	if (nums[low]>nums[high]){
		return low;
	} else {
		return high;
	};
};

setTimeout(function(){
	process.exit();
}, 86400000);
