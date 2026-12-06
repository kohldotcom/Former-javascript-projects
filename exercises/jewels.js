//leetcode 771
function numJewelsInStones(jewels, stones) {
    let count = 0; let last = [0,0]; let isJewel;
    for (i=0; i<stones.length; i++){
        if (stones[i]==last[0]){
            count+=last[1];
        } else {
            isJewel = false;
            for (j=0; j<jewels.length; j++){
                if (stones[i]==jewels[j]){
                    count+=1;
                    last = [stones[i],1];
                    isJewel = true;
                    break;
                };
            if (isJewel==false){
                last = [stones[i],0];
            };
            };
        };
    };
    return count;
};

setTimeout(function(){
	process.exit();
}, 86400000);
