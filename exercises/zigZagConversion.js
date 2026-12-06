//leetcode 6
var convert = function(s, numRows) {
    if (numRows==1){return s;};
    let solution = [];;
	let nums = [];
	for (a=0; a<s.length; a++){solution.push(' ');};
	for (b=0; b<numRows; b++){
		nums.push(0);
	};
	for (c=0; c<s.length; c++){
		nums[Math.min( c%(2*numRows-2), 2*numRows-2 - c%(2*numRows-2) )] += 1;
	};
	let sum = 0;
	for (d=0; d<nums.length; d++){
		sum += nums[d];
	};
	for (e=nums.length-1; e>=0; e--){
		sum -= nums[e];
		nums[e] = sum;
	};
	for (f=0; f<s.length; f++){
		let temp = Math.min( f%(2*numRows-2), 2*numRows-2 - f%(2*numRows-2) );
        let pos = nums[temp];
		while (solution[pos]!=' '){pos += 1;};
		solution[pos] = s[f];
			
	};
	return solution.join('');
};

setTimeout(function(){
	process.exit();
}, 86400000);
