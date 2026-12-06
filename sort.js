function insertionsort(arr){
	for (i=0; i<arr.length; i++){
		let j=i;
		while (arr[j-1]>arr[j] && j>0){
			swap(arr, j-1, j);
			j -= 1;
		};
	};
	return;
};

function quicksort1(arr, low, high){
	if (low>=high || low<0){return;};
	let pivot = arr[high];
	let pivotFinalIndex = low;
	for (let j=low; j<high; j++){
		if (arr[j]<pivot){
			swap(arr, j, pivotFinalIndex);
			pivotFinalIndex += 1;
		};
	};
	swap(arr, high, pivotFinalIndex);
	quicksort1(arr, low, pivotFinalIndex-1);
	quicksort1(arr, pivotFinalIndex+1, high);
	return;
};

function quicksort2(arr, low, high){
	if (low>=high){return;};
	let pivot = arr[low];
	let left=low-1;
	let right=high+1;
	loop1: while(true){
		do {
			left += 1;
		} while (arr[left]<pivot);
		
		do {
			right -= 1;
		} while (arr[right]>pivot);
		
		if (left>=right){break loop1;};
		
		swap(arr, left, right);
	};
	quicksort2(arr, low, right);
	quicksort2(arr, right+1, high);
	return;
};

function bubblesort(arr){
	for (i=arr.length-1; i>0; i--){
		for (j=1; j<=i; j++){
			if (arr[j-1]>arr[j]){
				swap(arr, j-1, j);
			};
		};
	};
	return;
};

function cocktailsort(arr){
	let a=0;
	while (a<0.5*arr.length){
		for (i=a; i<arr.length-1-a; i++){
			if (arr[i]>arr[i+1]){swap(arr, i, i+1)};
		};
		for (j=arr.length-3-a; j>=0; j--){
			if (arr[j]>arr[j+1]){swap(arr, j, j+1)};
		};
		a++;
	};
	return;
};

function radixsort(arr){};

function shellsort(arr){
	let a = 1;
	loop1: while (Math.floor(arr.length/2**a)>0){
		let h = Math.floor(arr.length/2**a);
		loop2: for (i=0; i<h; i++){
			loop3: for (j=i+h; j<arr.length; j += h){
				let k = j;
				loop4: while (arr[k-h]>arr[k] && k>=h){
					swap(arr, k-h, k);
					k -= h;
				};
			};
		};
		a += 1;
	};
	return;
};

function swap(arr, i, j){
	let temp = arr[j]
	arr[j] = arr[i];
	arr[i] = temp;
	return;
};

function rand(n){
	let arr = [];
	for (i=1; i<=n; i++){
		arr.push(Math.floor(Math.random()*n + 1));
	};
	return arr;
}

let testArray = rand(1e6);
let sorts = [[insertionsort, "insertion sort"], [quicksort1, "quicksort1"], [quicksort2, "quicksort2"], [bubblesort, "bubble sort"], [cocktailsort, "cocktail sort"], [shellsort, "shell sort"]];

function recordedSpeed(i){
	let p = JSON.parse(JSON.stringify(testArray));
	let start = Date.now();
	if (i==1 || i==2){
		sorts[i][0](p, 0, p.length-1);
	} else {
		sorts[i][0](p);
	};
	let finish = Date.now();
	console.log(p);
	console.log("Actually sorted: "+isSorted(p));
	return finish - start;
};

function isSorted(arr){
	for (i=0; i<arr.length-1; i++){
		if (arr[i]>arr[i+1]){
			console.log(i+", "+Number(i+1));
			console.log([arr[i-3], arr[i-2], arr[i-1], arr[i], arr[i+1], arr[i+2], arr[i+3]]);
			return false;
		};
	};
	return true;
};

let loopityloop = [1, 2, 5];
for (z=0; z<loopityloop.length; z++){
	console.log(sorts[loopityloop[z]][1]+" lasted "+recordedSpeed(loopityloop[z])+" milliseconds");
};

/*let works = true;
for (y=1; y<1e4; y++){
	let testArray2 = rand(y);
	shellsort(testArray2);
	if (isSorted(testArray2)==false){
		works = false;
	};
	console.log(y+": shell sort still works: "+works);
};

console.log("shell sort works: "+works);

let testArray1 = rand(1e6);
console.log(testArray1);
quicksort1(testArray1, 0, testArray1.length-1);
console.log(testArray1);*/

setTimeout(function(){
	process.exit();
}, 86400000);