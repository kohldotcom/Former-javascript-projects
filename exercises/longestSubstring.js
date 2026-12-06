//leetcode 3
function lengthOfLongestSubstring(s){
    let length = 0; let i, j;
    function checkString(start, end){
		if (start>end){end=start;};
        for (i=end+1; i<s.length; i++){
            for (j=start; j<=end; j++){
                if (s[i]==s[j]){
                    if (end-start+1>length){length=end-start+1;};
                    checkString(start+1, end);
					return;
                };
            };
            end+=1;
            };
        if (end==s.length-1){
            if (end-start+1>length){length=end-start+1;};
            return;
        };
    };
	checkString(0, 0);
	return length;
	
};

setTimeout(function(){
	process.exit();
}, 86400000);
