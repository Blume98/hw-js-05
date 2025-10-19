const sortByDescendingFriendCount = (users) => {
  const sortFriends = users.toSorted(
    (firstUser, secondUser) => secondUser.friends.length - firstUser.friends.length
  );
  return sortFriends;
};
