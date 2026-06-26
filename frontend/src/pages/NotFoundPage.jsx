import { Link } from "react-router-dom";

function NotFoundPage(){

    return(

        <div
        style={{
            textAlign:"center",
            marginTop:"120px"
        }}
        >

            <h1
            style={{fontSize:"70px"}}
            >
                404
            </h1>

            <h2>Oops! Page Not Found</h2>

            <p>
                The page you're looking for doesn't exist.
            </p>

            <Link to="/">

                <button
                style={{
                    marginTop:"30px"
                }}
                >
                    Back to Home
                </button>

            </Link>

        </div>

    )

}

export default NotFoundPage;