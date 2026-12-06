//leetcode 290
function wordPattern(pattern, s) {
    let pArr = pattern.split('');
    let sArr = s.split(' ');
    if (pArr.length!=sArr.length){return false;};
    let mappings = [];
    for (i=0; i<pArr.length; i++){
        let first = true;
        for (j=0; j<mappings.length; j++){
            if (mappings[j][0]==pArr[i]){first=false;};
        };
        if (first==true){
            for (l=0; l<mappings.length; l++){
                if (sArr[i]==mappings[l][1]){return false;};
            };
            mappings.push([pArr[i],sArr[i]]);
        } else {
            for (k=0; k<mappings.length; k++){
                if (mappings[k][0]==pArr[i] && mappings[k][1]!=sArr[i]){return false;};
            };
        };
    };
    return true;

};

setTimeout(function(){
	process.exit();
}, 86400000);
