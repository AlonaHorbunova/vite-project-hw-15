import React, { useState, useMemo, useCallback } from "react";
import Header from "./components/Header";
import FilterInput from "./components/FilterInput";
import UserList from "./components/UserList";
import styles from "./App.module.css";

const App = () => {
  const [userList] = useState([
    { id: 1, name: "Bella" },
    { id: 2, name: "Greg" },
    { id: 3, name: "Dayana" },
    { id: 4, name: "Max" },
    { id: 5, name: "Tom" },
  ]);

  const [filter, setFilter] = useState("");

  const filterUsers = useCallback(
    (filterText) => {
      return userList.filter((user) =>
        user.name.toLowerCase().includes(filterText.toLowerCase())
      );
    },
    [userList]
  );

  const filteredUsers = useMemo(
    () => filterUsers(filter),
    [filter, filterUsers]
  );

  return (
    <div className={styles.container}>
      <Header />
      <FilterInput filter={filter} setFilter={setFilter} />
      <UserList users={filteredUsers} />
    </div>
  );
};

export default App;
