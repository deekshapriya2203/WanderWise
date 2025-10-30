import React, { useContext, useState } from "react";
import { Button, Card } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Usercontext } from "../Usercontext";

export default function Login() {
  const navigate = useNavigate();
  const { setuser } = useContext(Usercontext);
  const users = ["Customer", "Cab", "Guide", "Admin"];
  const [role, setRoll] = useState("");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (role === "") {
      toast.error("select the role", { theme: "colored" });
    } else if (id === "" || password === "") {
      toast.error("fill the email and password", { theme: "colored" });
    } else {
      try {
        const response = await fetch("http://localhost:8087/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role: role,
            email: id,
            password: password,
          }),
        });

        if (role === "Customer" && response.ok) {
          const userData = await response.json();
          setuser(userData);
          console.log(userData)
          navigate("/userMain");
          toast.success("Login Successful");
        } else if (role === "Cab" && response.ok) {
          const userData = await response.json();
          setuser(userData);
          navigate("/cabMain");
          toast.success("Login Successful");
        } else if (role === "Guide" && response.ok) {
          const userData = await response.json();
          setuser(userData);
          navigate("/guidMain");
          toast.success("Login Successful");
        } else if (role === "Admin" && response.ok) {
          const userData = await response.json();
          setuser(userData);
          navigate("/adminMain");
          toast.success("Login Successful");
        } else {
          toast.error("Invalid credentials", { theme: "colored" });
        }
      } catch (err) {
        console.log(err);
        toast.error(
          err.response.data ? err.response.data : "Failed to login"
        );
      }
    }
  };

  return (
    <div className="bg-login">
      <Card className="mrg w-50 mx-auto m-4 ">
        <Card.Body>
          <div className="times" onClick={() => navigate("/")}>
            &times;   
          </div>
          <Card.Title className="text-center ">
            <h1>Login</h1>
            <p className="text-secondary">"Securely Access Your Account"</p>
            <br />
          </Card.Title>
          <form onSubmit={handleLogin}>
            <Card.Text>
              <label className="text-center">Select User Type</label>
              <select
                className="form-select mb-3 text-center"
                value={role}
                onChange={(e) => setRoll(e.target.value)}
                required
              >
                <option value="" disabled>Select User Type</option>
                {users.map((element, index) => {
                  return (
                    <option value={element} key={index}>
                      {element}
                    </option>
                  );
                })}
              </select>
              <label>Enter Email</label>
              <input
                type={"text"}
                className="form-control mb-3"
                value={id}
                onChange={(e) => setId(e.target.value)}
                required
              />
              <label>Enter Password</label>
              <input
                type={"password"}
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Card.Text>
            <div className="d-flex gap-3 mt-3">
              <Button className="btn btn-primary w-75 mx-auto" type="submit">
                Login
              </Button>
            </div>
            <div className="mx-auto text-dark">
              <p>
                User Should only access the Registration
                <br />
                New Users Only!<br />
                <Link to="/userRegistration">New Registration</Link>
              </p>
            </div>
          </form>
        </Card.Body>
      </Card>
      <ToastContainer />
    </div>
  );
}
