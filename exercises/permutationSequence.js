//leetcode 60
function getPermutation(n, k) {
    function factorial(m){
		if (m==1 || m==0){return 1;};
		return m*factorial(m-1);
	};
	
	if (n==1) return '1';
	let array = [];
	let solution = [];
	for (a=1; a<=n; a++){
		array.push(a);
	};
	
	loop1: for (b=1; b<=n; b++){
		let f = factorial(n-b)
		let div = Math.floor(k/f);
		k = k%f;
		//console.log('fac= '+f+', div= '+div);
		//console.log('b= '+b+', k= '+k);
		if (k==0){
			solution.push(array[div-1]);
			array.splice(div-1, 1);
			loop2: while (array.length>0){
				solution.push(array[array.length-1]);
				array.pop();
			};
			break loop1;
		};
		solution.push(array[div]);
		array.splice(div, 1);
	};
	
	solution = solution.join('');
    return solution;
	//console.log(solution);
};

setTimeout(function(){
	process.exit();
}, 86400000);

