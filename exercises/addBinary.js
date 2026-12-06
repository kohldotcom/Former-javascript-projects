//leetcode 67
function addBinary(a, b) {
    let arrA = []; let arrB = []; let answer = '';
	for (i=0; i<Math.max(a.length, b.length); i++){
		if (i<a.length){arrA.push(a[a.length-1-i]);};
		if (i<b.length){arrB.push(b[b.length-1-i]);};
	};
	console.log(arrA); console.log(arrB);
	let temp = 0; let ba; let bb;
	for (j=0; j<Math.max(arrA.length, arrB.length); j++){
		if (j>=arrA.length){
			ba = 0; bb = Number(arrB[j]);
		} else if (j>=arrB.length){
			bb = 0; ba = Number(arrA[j]);
		} else {
			ba = Number(arrA[j]); bb = Number(arrB[j]);
		};
		answer = String(Number(ba+bb+temp)%2) + answer;
		if (ba+bb+temp>1){
			temp = 1;
		} else {
			temp = 0;
		};
	};
	if (temp==1){answer = '1'+answer;};
	return answer;
};

setTimeout(function(){
	process.exit();
}, 86400000);
