//leetcode 36
function isValidSudoku(board) {
    let squares = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
	loop1: for (let i=0; i<board.length; i++){
		loop2: for (let j=0; j<board[i].length; j++){
			
			if (board[i][j]=='.'){
				continue loop2;
			} else {
				for (let k=i+1; k<board.length; k++){
					if (board[k][j]==board[i][j]){return false;};
				};
				for (let l=j+1; l<board.length; l++){
					if (board[i][l]==board[i][j]){return false;};
				};
				
				let a = Math.floor(i/3);
				let b = Math.floor(j/3);
				loop3: for (m=0; m<squares.length; m++){
					if (squares[m][0]+3*a==i && squares[m][1]+3*b==j){continue loop3;}
					if (board[squares[m][0]+3*a][squares[m][1]+3*b]==board[i][j]){return false;};
				};
			};
			
		};
	};
	return true;
};

setTimeout(function(){
	process.exit();
}, 86400000);
