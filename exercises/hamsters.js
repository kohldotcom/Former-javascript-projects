//leetcode 2086
function minimumBuckets(hamsters) {
    let i=0;
	let pairs = 0;
	let singles = 0;
    while (i<hamsters.length){
		if (hamsters[i]=="H" && hamsters[i+1]=="." && hamsters[i+2]=="H"){
			pairs += 1;
			i += 3;
		} else if (hamsters[i]=="H" && hamsters[i+1]!="." && hamsters[i-1]!="."){
			return -1;
		} else if (hamsters[i]=="H" && (hamsters[i+1]=="." || hamsters[i-1]==".")){
			singles += 1;
			i += 1;
		} else {
			i += 1;
		}
	};
	return pairs+singles;
};
