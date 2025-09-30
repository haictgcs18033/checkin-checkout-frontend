import React from "react";
import "../user/scss/ErrorPage.scss"
import { useNavigate } from "react-router-dom";
function ErrorPage() {
    const navigate = useNavigate()
  return (
    <div className="error-page-container d-flex justify-content-center align-items-center">
      <div className="error-page-wrapper">
        <h3>404</h3>
        <h1>Page not found</h1>
        <p>Sorry, we couldn’t find the page you’re looking for.</p>
        <button onClick={()=>navigate("/")}>Go back home</button>
      </div>
    </div>
  );
}

export default ErrorPage;
