import React from "react";
import { Outlet } from "react-router";

export default function Dashboard() {
  return (
    <>
          <div className="text-3xl text-fuchsia-500">Welcome to Dashboard</div>
          <hr />
      <Outlet />
    </>
  );
}
