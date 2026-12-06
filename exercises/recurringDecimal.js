//leetcode 166
function fractionToDecimal(numerator, denominator) {
    if (numerator==0){return "0";};
    let storage = [];
	let negatives = 0;
	if (numerator<0){
		numerator = Math.round(numerator * (-1));
		negatives += 1;
	};
	if (denominator<0){
		denominator = Math.round(denominator * (-1));
		negatives += 1;
	};
	let prefix = "";
	if (negatives%2 == 1){prefix = "-"};
    let integer = Math.floor(numerator/denominator); let result = []; let r = numerator;
	let index;
	let repeating = -1;
    loop0: while (true){
		r = Math.round(10 * (r % denominator));
		if (r==0){break loop0;};
		index = Math.round((r/10) % 1e8);
		//console.log("r= "+r+", index= "+index);
		if (typeof storage[index] == "undefined"){
			storage[index] = [[r, result.length]];
		} else {
			for (let i=0; i<storage[index].length; i++){
				if (storage[index][i][0]==r){
					//console.log("Breaking");
					repeating = storage[index][i][1];
					break loop0;
				};
			}
			storage[index].push([r, result.length]);
		};
		//console.log(storage[index]);
		result.push(String(Math.floor(r/denominator)));
	};
	//console.log(repeating);
	//console.log(result);
	if (repeating>=0){
		result.splice(repeating, 0, "(");
		result.splice(result.length, 0, ")");
	};
    if (result.length==0){
        return prefix+String(integer);
    } else {
        return prefix+String(integer)+"."+result.join("");
    };
};

setTimeout(function(){
	process.exit();
}, 86400000);
