let arr = [1, 2, 3, 4, 5, 6, 7, 8, 8, 8];

let target = 5;

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let mid = 0;

  while (left <= right) {
    mid = left + Math.floor((right - left) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid + 1;
    }
  }
  return -1;
}

console.log(binarySearch(arr, target));
