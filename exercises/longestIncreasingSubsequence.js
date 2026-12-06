//patience sort
//leetcode 300
var lengthOfLIS = function(nums) {
    let piles = [];
	loop1: for (let a=1; a<nums.length; a++){
		piles.push(a);
		loop2: for (let b=0; b<piles.length; b++){
			if (nums[a] <= nums[piles[b]-1]){
				let e = nums[a];
				nums.splice(a, 1);
				nums.splice(piles[b], 0, e);
				for (let c=b; c<piles.length; c++){
					piles[c] += 1;
				};
				piles.pop();
				continue loop1;
			};
		};
		
	};
	//console.log(nums);
	//console.log("Piles= ["+piles+"]");
	//console.log(piles.length+1);
    return piles.length+1;
