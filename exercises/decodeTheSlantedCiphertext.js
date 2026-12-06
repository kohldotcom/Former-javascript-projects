//leetcode 2075
var decodeCiphertext = function(encodedText, rows) {
    let columns = encodedText.length/rows;
	let originalText = '';
	loop1: for (a=0; a<columns; a++){
		loop2: for (b=0; b<Math.min(rows, columns-a); b++){
			
			originalText += encodedText[a+b*(columns+1)];
		};
	};
    return originalText.trimEnd();
};

setTimeout(function(){
	process.exit();
}, 86400000);
