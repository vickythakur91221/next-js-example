import React from "react";
import Header from "./Header";
import Footer from "./Footer";

function CommonLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default CommonLayout;
