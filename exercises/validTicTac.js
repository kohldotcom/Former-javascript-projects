//leetcode 794
var validTicTacToe = function(board) {
    let xWin = false;
	let oWin = false;
	let xCount = 0;
	let oCount = 0;
	loop1: for (a=0; a<9; a++){
		let ch = board[Math.floor(a/3)][a%3];
		if (ch==" "){
			continue loop1;
		} else {
			let won;
			if (ch=="X"){
				xCount += 1;
				won = xWin;
			} else {
				oCount += 1;
				won = oWin;
			};
			if (won==0){
				let dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
				loop2: for (b=0; b<dirs.length; b++){
					let group = 1;
					let i = Math.floor(a/3);
					let j = a%3;
					loop3: while (i+dirs[b][0]<3 && j+dirs[b][1]<3){
						if (board[i+dirs[b][0]][j+dirs[b][1]]!=ch){break loop3;};
						group += 1;
						i += dirs[b][0];
						j += dirs[b][1];
						if (group==3){
							if (ch=="X"){
								xWin = true;
							} else {
								oWin = true;
							};
							break loop2;
						};
					};
				};
				
			};
		};
	};
	if ((xWin==1 && oWin==1) || (xCount-oCount>1) || (xCount-oCount<0) || (xWin==1 && xCount-oCount!=1) || (oWin==1 && xCount-oCount!=0)){return false;};
	return true;
};

setTimeout(function(){
	process.exit();
}, 86400000);
