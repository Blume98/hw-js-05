const getUsersWithFriend = (users, friendName) => {
  const findFriends = users.filter((user) => user.friends.includes(friendName));
  return findFriends;
};
