//leetcode 509
function fib1(n) {
    let fibs = [0, 1]
    for (i=2; i<=n; i++){
        fibs[i] = fibs[i-1]+fibs[i-2];
    }
    return fibs[n];
};

function fib2(n) {
    let a = 0;
    let b = 1;
    let c;
    if (n<=1){return n;};
    for (i=1; i<n; i++){
        c = a+b;
        a = b;
        b = c;
    };
    return c;
};

function fib3(n) {
    if (n<=1){return n;};
    return fib(n-1) + fib(n-2);
};

function fib4(n) {
    return Math.round( ( ( (1+Math.sqrt(5))/2 )**n- ( (1-Math.sqrt(5))/2 )**n )/Math.sqrt(5) );
};

setTimeout(function(){
	process.exit();
}, 86400000);
