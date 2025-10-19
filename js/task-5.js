const users = [
  { name: "Alice", balance: 3000, friends: ["Bob", "Carol"] },
  { name: "Bob", balance: 2500, friends: ["Alice"] },
  { name: "Carol", balance: 4000, friends: ["Alice", "Bob", "Dave"] },
  { name: "Dave", balance: 1500, friends: [] },
];
const getAverageBalanceByFriendCount = (users, minFriends) => {
  const totalBalance = users
    .filter((user) => user.friends.length >= minFriends)
    .map((user) => user.balance)
    .reduce((n, user) => n + user, 0);
  return totalBalance / users;
};

console.log(getAverageBalanceByFriendCount(users, 2)); // 3500
console.log(getAverageBalanceByFriendCount(users, 3)); // 4000
console.log(getAverageBalanceByFriendCount(users, 5)); // 0
