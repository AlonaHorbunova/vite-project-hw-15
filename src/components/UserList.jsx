import styles from "./UserList.module.css";

const UserList = ({ users }) => {
  return (
    <ul className={styles.list}>
      {users.map((user) => (
        <li key={user.id} className={styles.item}>
          {user.name}
        </li>
      ))}
    </ul>
  );
};

export default UserList;
