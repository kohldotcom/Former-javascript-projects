//leetcode 15
var threeSum = function(nums) {
    nums.sort(function(a, b){return a - b});
    let positiveIndex = nums.length;
    loop3: for (let b=0; b<nums.length; b++){
        if (nums[b]>0){
            positiveIndex = b;
            break loop3;
        }
    };
	let triplets = [];
	let left; let right;
	loop1: for (let a=0; a<Math.min(positiveIndex, nums.length-2); a++){
		if (a>0 && nums[a]==nums[a-1]){continue loop1;};
		left = a+1;
		right = nums.length-1;
		let sum;
		loop2: while (left<right){
			if (left>a+1 && nums[left]==nums[left-1]){
				left += 1;
				continue loop2;
			};
			if (right<nums.length-1 && nums[right]==nums[right+1]){
				right -= 1;
				continue loop2;
			};
			sum = nums[a] + nums[left] + nums[right];
			if (sum>0){
				right -= 1;
			} else if (sum<0){
				left += 1;
			} else {
				triplets.push([nums[a], nums[left], nums[right]]);
				left += 1;
				right -= 1;
			};
		};
	};
	return triplets;
};
