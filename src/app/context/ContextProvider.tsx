import React, { ReactNode, useEffect, useState } from "react";
import axios from "axios";
import { Member } from "../../lib/types/member";
import { serverApi } from "../../lib/config";
import { GlobalContext } from "../hooks/useGlobals";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authMember, setAuthMember] = useState<Member | null>(
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null,
  );
  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  useEffect(() => {
    let mounted = true;
    axios
      .get(`${serverApi}/member/detail`, { withCredentials: true })
      .then(({ data }) => {
        if (!mounted) return;
        setAuthMember(data);
        localStorage.setItem("memberData", JSON.stringify(data));
      })
      .catch(() => {
        if (!mounted) return;
        localStorage.removeItem("memberData");
        setAuthMember(null);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <GlobalContext.Provider
      value={{ authMember, setAuthMember, orderBuilder, setOrderBuilder }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
