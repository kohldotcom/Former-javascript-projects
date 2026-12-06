//leetcode 62
function uniquePaths(m, n) {
    function factorial(x){
        let product = 1;
        for (a=x; a>1; a--){
            product *= a;
        };
        return product;
    };
    return Math.round(factorial(Math.round(m+n-2))/(factorial(Math.round(m-1))*factorial(Math.round(n-1))));
};

setTimeout(function(){
	process.exit();
}, 86400000);
