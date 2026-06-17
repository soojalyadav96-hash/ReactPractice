import { Link } from "react-router-dom";
function Router() {
  return (
    <div className="container col-lg-5">
      <Link className="btn btn-primary" to="/path1">TodoCard</Link>
      <Link className="btn btn-success" to="/path2">CounterCard</Link>
    </div>
  );
}
export default Router;