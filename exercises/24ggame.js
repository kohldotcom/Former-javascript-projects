//leetcode 679
function judgePoint24(cards) {
    let operators = ["+", "-", "*", "/"];

    function point(cards) {
	
	    if (cards.length>1){
		    loop1: for (let a=0; a<operators.length; a++){
			
			    loop2: for (let b=0; b<cards.length; b++){
				
				    let k;
				    if (operators[a]=="+" || operators[a]=="*"){
					    k = b+1;
				    } else {
					    k = 0;
				    };
				
				    loop3: for (let c=k; c<cards.length; c++){
					    if (c==b){continue loop3;};
					     let newCards = structuredClone(cards);
					     let result = operation(cards[b], cards[c], operators[a]);
					    let indices = [b, c];
					     indices.sort(function(a, b){return a - b});
					    indices[1] -= 1;
					     newCards.splice(indices[0], 1);
					    newCards.splice(indices[1], 1);
					    newCards.push(result);
					    if (point(newCards)==true){return true;};
				    };
			    };
		    };
		    return false;
	
	    } else {
		    if (Math.abs(cards[0]-24)<1e-8){
			    return true;
		    } else {
			    return false;
		    };
		
	    };
    };

    function operation(a, b, o){
	    if (o=="+"){return a+b;};
	    if (o=="-"){return a-b;};
	    if (o=="*"){return a*b;};
	    if (o=="/"){return a/b;};
    };

    return point(cards);

};

setTimeout(function(){
	process.exit();
}, 86400000);
