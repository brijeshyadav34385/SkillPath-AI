import { Link } from "react-router-dom";


function NotFoundPage() {
    return (
        <div className="text-center p-20">
            <h1 className="text-5xl">
                404
            </h1>
            <p>
                Page Not Found
            </p>
            <Link
                to="/"
                className="text-blue-500">
                Go Home
            </Link>
        </div>
    )
}

export default NotFoundPage;