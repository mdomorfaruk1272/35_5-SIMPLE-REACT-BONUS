// const nums = [12, 25, 37, 29];
const friends = [
    {name: 'Rashed', money: 12},
    {name: 'Kashed', money: 25},
    {name: 'Pashed', money: 37},
    {name: 'Nashed', money: 29},
    {name: 'Munia',  money: 100}
];
// nums.map(num => num * 2);
// nums.filter(num => num > 20);
// nums.find(num => num > 23);

// const total = nums.reduce((total, num) => {
//     console.log(total, num);
//     return total + num
// }, 0);
// console.log(total);


const total = friends.reduce((sum, friend) =>{
    console.log(sum, friend);
    return sum + friend.money;
}, 0)

console.log(total);