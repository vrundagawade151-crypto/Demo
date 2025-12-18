import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";


function Home() {
  return (
    <>
      <br />
      <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Task Manager</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link as={Link} to="/signup">Signup</Nav.Link>
            <Nav.Link as={Link} to="/login">Login</Nav.Link>
            <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
            <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    <div className="container mt-5">
  <div className="text-center">
    <h1 className="fw-bold">Manage Your Tasks, Stay Productive</h1>
    <p className="text-muted mt-3">
      A simple and powerful task manager to help you organize your work,
      track progress, and meet deadlines effortlessly.
    </p>

<br/>
  </div>
</div>
<div className="container mt-5">
  <div className="row text-center">
    <h2 className="fw-semibold mb-4">Why Use Task Manager?</h2>

    <div className="col-md-4">
      <h5>📝 Easy Task Creation</h5>
      <p className="text-muted">
        Quickly add, edit, and delete tasks with a simple and intuitive interface.
      </p>
    </div>

    <div className="col-md-4">
      <h5>⏰ Deadline Tracking</h5>
      <p className="text-muted">
        Set due dates and stay on top of your deadlines without stress.
      </p>
    </div>

    <div className="col-md-4">
      <h5>✅ Track Progress</h5>
      <p className="text-muted">
        Mark tasks as completed and visualize your productivity.
      </p>
    </div>
  </div>
</div>
<br/>
{/* <div className="container mt-5 text-center">
  <h3 className="fw-semibold">Start Managing Your Tasks Today</h3>
  <p className="text-muted mt-2">
    Stay organized, focused, and in control of your daily work.
  </p>
  <Link to="/signup">
  <button className="btn btn-success mt-3">Create Your First Task</button></Link>
</div> */}

    </>
  );
}

export default Home;