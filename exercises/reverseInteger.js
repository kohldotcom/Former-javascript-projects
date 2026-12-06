//leetcode 7
function reverse(x) {
   if (x>=2**31 || x<-(2**31)){return 0;};
   let sign = 1; let num = '';
   if (x<0){sign=-1; x=Math.abs(x);}; 
   x = String(x);
   for (i=x.length-1; i>=0; i--){num += x[i];};
   num = Number(num)*sign;
   if (num>=2**31 || num<-(2**31)){return 0;};
   return num;
};

setTimeout(function(){
	process.exit();
}, 86400000);
