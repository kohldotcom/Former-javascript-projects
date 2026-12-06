//leetcode 2125
var numberOfBeams = function(bank) {
    let count = 0;
    let array = [];
    loop1: for (i=0; i<bank.length; i++){
        let ones = 0;
        loop2: for (j=0; j<bank[i].length; j++){
            if (bank[i][j]=='1'){
                ones += 1;
            };
        };
        if (ones==0){continue loop1;};
        array.push(ones);
        if (array.length==2){
            count += array[0]*array[1];
            array.shift();
        };
    
    };
    return count;
};

setTimeout(function(){
	process.exit();
}, 86400000);
