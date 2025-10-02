import React from "react";

function Header() {
  return (
    <header className="govt-header">
      <div className="header-left">
        <img src="/images/chandrababu.naidu.jpg" alt="Left Logo" className="header-img" />
      </div>
      <div className="header-center">
        <img src="/images/AP_NEW_LOGO.png" alt="Center Logo" className="header-logo" />
        <h1>AP Government Forms Portal</h1>
      </div>
      <div className="header-right">
        <img src="/images/DCM_LOGO_AP.jpg" alt="Right Logo" className="header-img" />
      </div>
    </header>
  );
}

export default Header;
