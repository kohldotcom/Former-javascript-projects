//leetcode 1
function twoSum(nums, target) {
   for (i=0; i<nums.length-1; i++){
    for (j=i+1; j<nums.length; j++){
        if (nums[j]==target-nums[i]){
            return [i,j];
        }
    }
   }
   return "No solution";
};

setTimeout(function(){
	process.exit();
}, 86400000);
