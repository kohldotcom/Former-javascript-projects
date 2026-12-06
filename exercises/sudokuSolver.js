//leetcode 37
function solveSudoku(board) {
    let solution;
	let nums = [0, 0, 0, 0, 0, 0, 0, 0, 0];
	for (let a=0; a<board.length; a++){
		for (let b=0; b<board[a].length; b++){
			if (board[a][b]!='.'){nums[Number(board[a][b])-1] += 1;};
		};
	};
	let solved = false;
	function fill(i){
		loop1: for (let c=0; c<9; c++){
			if (i<80){
				while (board[Math.floor(i/9)][i%9]!='.' && i<80){
					i++;
				};
			} 
			if (i==80 && board[Math.floor(i/9)][i%9]!='.'){
				i++;
			};
			if (nums[c]==9 && i<80){
				continue loop1;
			} else if (i<81){
				board[Math.floor(i/9)][i%9] = String(c+1);
				if (isValidSudoku(board, i)==false){
					board[Math.floor(i/9)][i%9] = '.';
					continue loop1;
				}
				nums[c] += 1;
				fill(i+1);
				if (solved==true){return;};
				nums[c] -= 1;
				board[Math.floor(i/9)][i%9] = '.'
			} else {
				solved = true;
				solution = JSON.parse(JSON.stringify(board));
				return;
			};
		};
		return;
	};
	
	
	function isValidSudoku(board, c) {
		let i = Math.floor(c/9);
		let j = c%9
		let squares = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
			if (board[i][j]=='.'){
				return true;
			} else {
				for (k=0; k<board.length; k++){
					if (board[k][j]==board[i][j] && k!=i){return false;};
				};
				for (l=0; l<board[i].length; l++){
					if (board[i][l]==board[i][j] && l!=j){return false;};
				};
				
				let a = Math.floor(i/3);
				let b = Math.floor(j/3);
				loop3: for (m=0; m<squares.length; m++){
					if (squares[m][0]+3*a==i && squares[m][1]+3*b==j){continue loop3;}
					if (board[squares[m][0]+3*a][squares[m][1]+3*b]==board[i][j]){return false;};
				};
			};
			
		return true;
	};
	fill(0);
    return board;
};

setTimeout(function(){
	process.exit();
}, 86400000);
