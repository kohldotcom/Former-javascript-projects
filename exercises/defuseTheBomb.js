//leetcode 1652
function decrypt(code, k) {
    let solution = [];
    for (a=0; a<code.length; a++){
        solution.push(0);
    };
    if (k==0){return solution;};
    let start = 1; if (k<0){start = -1};
    for (b=0; b<solution.length; b++){
        let sum = 0;
        for (c=1; c<=Math.abs(k); c++){
            let index = b + start*c;
            if (index>=solution.length){
                index -= solution.length;
            } else if (index<0){
                index += solution.length;
            }
            sum += code[index];
        };
        solution[b] = sum;
    };
    return solution;
};

setTimeout(function(){
	process.exit();
}, 86400000);
