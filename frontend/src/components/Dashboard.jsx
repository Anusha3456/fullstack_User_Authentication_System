import { useContext, useEffect, useState } from "react";

import { Authcontext } from "../context/Authcontext" //which typically provides authentication-related values (e.g., a user token).

const Dashboard = () => {
    const { token } = useContext(Authcontext) //Reads the token value from AuthContext.
    // token is expected to be a string (e.g., JWT) used for authenticating API requests.
    const [data, setData] = useState('')

    useEffect(() => {
        if (!token) return setData('No token found')
        fetch("http://localhost:3000/api/user/protected", { //Performs an HTTP GET request to /api/auth/protected.
            // Adds an Authorization header in the format Bearer <token>, which many APIs expect for bearer-token authentication.
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                authorization: `Bearer ${token}`
            }
        }).then((res) => res.json())
            .then((data) => {                       //On successful JSON parse, set data
                setData(data.message || JSON.stringify(data))
            })
            .catch(() => setData('unauthorized'))
    }, [token])

    return (  //Renders a simple div showing the label "Dashboard:" followed by the value of data.
        <div>
            <h3>Dashboard</h3>
            <p>{data}</p>
        </div>
    )
}

export default Dashboard;


