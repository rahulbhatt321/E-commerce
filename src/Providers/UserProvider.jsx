
import React, { useEffect, useState } from "react";
import axios from "axios";
import { UserContext } from "../Contexts";

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoadingUser(false);
      return;
    }

    axios.get("https://myeasykart.codeyogi.io/me", {
      headers: {
        Authorization: token,
      },
    })
      .then((response) => {
        setUser(response.data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => {
        setLoadingUser(false);
      });
  }, []);

  if (loadingUser) {
    return <div>Loading user...</div>;
  }

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
