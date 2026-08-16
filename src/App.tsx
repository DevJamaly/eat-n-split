import React, { useState, type SubmitEvent } from 'react';

interface User {
  id: string;
  name: string;
  image: string;
  balance: number;
}

const initialFriends: User[] = [
  {
    id: '118836',
    name: 'Clark',
    image: 'https://i.pravatar.cc/100?u=118836',
    balance: -7,
  },
  {
    id: '933372',
    name: 'Sarah',
    image: 'https://i.pravatar.cc/100?u=933372',
    balance: 20,
  },
  {
    id: '499476',
    name: 'Anthony',
    image: 'https://i.pravatar.cc/100?u=499476',
    balance: 0,
  },
];

function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setSelectedFried] = useState<User | null>(null);

  function handleAddFriendToggle() {
    setShowAddFriend(show => !show);
  }

  function handleAddFriend(newFriend: User) {
    setFriends(friends => [...friends, newFriend]);
    setShowAddFriend(false);
  }

  function handleFriendSelection(friend: User) {
    setShowAddFriend(false);
    if (selectedFriend?.id == friend.id) setSelectedFried(null);
    else setSelectedFried(friend);
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          friends={friends}
          selectedFriend={selectedFriend}
          onFriendSelected={handleFriendSelection}
        />
        {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}
        <Button onClick={handleAddFriendToggle}>
          {showAddFriend ? 'Close' : 'Add friend'}
        </Button>
      </div>
      {selectedFriend && <FormSplitBill selectedFriend={selectedFriend} />}
    </div>
  );
}

interface FriendsListProps {
  friends: User[];
  selectedFriend: User | null;
  onFriendSelected: (friend: User) => void;
}

function FriendsList({
  friends,
  selectedFriend,
  onFriendSelected,
}: FriendsListProps) {
  return (
    <ul>
      {friends.map(friend => (
        <Friend
          friend={friend}
          key={friend.id}
          selectedFriend={selectedFriend}
          onFriendSelected={onFriendSelected}
        />
      ))}
    </ul>
  );
}

interface FriendProps {
  friend: User;
  selectedFriend: User | null;
  onFriendSelected: (friend: User) => void;
}

function Friend({ friend, selectedFriend, onFriendSelected }: FriendProps) {
  const isSelected = selectedFriend?.id === friend.id;
  return (
    <li className={isSelected ? 'selected' : ''}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      {friend.balance < 0 && (
        <p className="red">
          You owe {friend.name} {Math.abs(friend.balance)}€
        </p>
      )}
      {friend.balance > 0 && (
        <p className="green">
          {friend.name} owes you {Math.abs(friend.balance)}€
        </p>
      )}
      {friend.balance === 0 && <p>You and {friend.name} are even</p>}
      <Button onClick={() => onFriendSelected(friend)}>
        {isSelected ? 'Close' : 'Select'}
      </Button>
    </li>
  );
}

interface ButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
}

function Button({ onClick, children }: ButtonProps) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

interface FormAddFriendProps {
  onAddFriend: (newFriend: User) => void;
}

function FormAddFriend({ onAddFriend }: FormAddFriendProps) {
  const [name, setName] = useState('');
  const [image, setImage] = useState('https://i.pravatar.cc/100');

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!name || !image) return;
    const id = crypto.randomUUID();
    const newFriend: User = {
      id,
      name,
      image: `${image}?=${id}`,
      balance: 0,
    };

    onAddFriend(newFriend);
    setName('');
    setImage('https://i.pravatar.cc/100');
  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <label>🧑🏽‍🤝‍👩🏻 Friend name</label>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        autoFocus
      />

      <label>🖼️ Image URL</label>
      <input
        type="text"
        value={image}
        onChange={e => setImage(e.target.value)}
      />

      <Button>Add</Button>
    </form>
  );
}

interface FormSplitBillProps {
  selectedFriend: User;
}

function FormSplitBill({ selectedFriend }: FormSplitBillProps) {
  return (
    <form className="form-split-bill">
      <h2>Split a bill with {selectedFriend.name}</h2>

      <label>💲 Bill value</label>
      <input type="number" />

      <label>🙋‍♂️ Your expense</label>
      <input type="number" />

      <label>🧍 {selectedFriend.name}'s expense</label>
      <input type="number" disabled />

      <label>🤑 Who is paying the bill?</label>
      <select>
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>

      <Button>Split Bill</Button>
    </form>
  );
}

export default App;
