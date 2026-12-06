//PASTE INTO A .JS FILE AND RUN WITH NODEJS
 
const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
let grid = [[' ', ' ', ' '], [' ', ' ', ' '], [' ', ' ', ' ']];
console.log("\x1b[91mMADE BY \x1b[33mD\x1b[34mO\x1b[35mA\x1b[36mS\x1b[37mT\x1b[95mU\x1b[94mX\x1b[91m 0006-2026 (c) ALL RIGHTS RESERVED.\x1b[32m\n")
playFirst();
//display();
//console.log(evaluate(1));
function playFirst(){
    rl.question('Do you want to play first(Y/N)? ',
    (answer) => {
        if (answer!="Y" && answer!="N"){console.log("Invalid input"); playFirst();};
        if (answer=="N"){
            let rand = 2*Math.floor(Math.random()*5);
            grid[Math.floor(rand/3)][rand%3] = "x";
        };
        display();
        input();
    });
};
 
function input(){
    slots = 0;
    for (let pos=0; pos<9; pos++){
        if (grid[Math.floor(pos/3)][pos%3]==' '){slots++;};
    };
    if (slots==0){end('draw'); return;};
    rl.question('Input your move in the form of numbers 1-9: ',
    (answer) => {
        if (answer!=parseInt(answer) || answer<1 || answer>9 || grid[Math.floor((answer-1)/3)][(answer-1)%3]!=' '){
            console.log("Invalid input");
            input();
        } else {
            moves(answer-1);
            input();
        };
    });
};
 
function end(outcome){
    if (outcome=='o'){
        console.log('You won');
    } else if (outcome=='x'){
        console.log('You lost');
    } else {console.log('A draw');};
    rl.question('Play again Y/N?',
    (answer) => {
        if (answer=='Y'){
            grid = [[' ', ' ', ' '], [' ', ' ', ' '], [' ', ' ', ' ']];
            console.clear();
            console.log("\x1b[91mMADE BY \x1b[33mD\x1b[34mO\x1b[35mA\x1b[36mS\x1b[37mT\x1b[95mU\x1b[94mX\x1b[91m 0006-2026 (c) ALL RIGHTS RESERVED.\x1b[32m\n")
            playFirst();
        } else {
            exit();
        };
    });
    
};
 
function display(){
    console.log("\x1b[37m");
    for (a=0; a<grid.length; a++){
        console.log(grid[a].join('|'));
    };
    console.log("\x1b[32m");
};
 
function moves(m){
 
    grid[Math.floor(m/3)][m%3] = 'o';
    display();
    if (wincheck('o', Math.floor(m/3), m%3)==true){end('o');};
    let response = evaluate(1);
    if (typeof response[1]=="undefined"){
        end("draw");
        return;
    };
    grid[Math.floor(response[1]/3)][response[1]%3] = 'x';
    display();
    if (wincheck('x', Math.floor(response[1]/3), response[1]%3)==true){end('x');};
};
 
function evaluate(i){
    let ch;
    if (i>0){ch='x'} else {ch='o'};
    let filled = 0; let max = [];
    loop1: for (let e=0; e<grid.length; e++){
        loop2: for (let f=0; f<grid[e].length; f++){
            
            if (grid[e][f]==' '){
                grid[e][f]=ch;
                if (wincheck(ch, e, f)==true){
                    grid[e][f]=' ';
                    return [i, 3*e + f];
                } else {
                    let ar = evaluate(-i);
                    if (ar[0]==i){
                        grid[e][f]=' '; 
                        return [i, 3*e + f];
                    } else if (max.length==0 || Math.abs(ar[0])<Math.abs(max[0])){
                        max = [ar[0], 3*e + f];
                    };
                };  
                grid[e][f]=' ';
            } else {
                filled += 1;
            };
        };
    };
    if (filled==9){
        return [0];
    } else {
        return max;
    };
};
 
function wincheck(ch, y, x){
    let directions = [[-1, 0], [-1, 1], [0, 1], [1, 1]];
    let count=1;
    loop1: for (let a=0; a<2*directions.length; a++){
        if (a%2==0){count=1;};
        let h = y + (-1)**(a%2) * directions[Math.floor(a/2)][0];
        let g = x + (-1)**(a%2) * directions[Math.floor(a/2)][1];
        loop2: while (h>=0 && h<3 && g>=0 && g<3){
            if (grid[h][g]==ch){count += 1;} else {continue loop1;};
            if (count==3){return true;};
            h += (-1)**(a%2) * directions[Math.floor(a/2)][0];
            g += (-1)**(a%2) * directions[Math.floor(a/2)][1];
        };
    };
    return false;
};
 
setTimeout(function(){
    process.exit();
}, 86400000);
