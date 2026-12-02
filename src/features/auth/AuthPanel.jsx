"use client";

import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "./authSlice";

export default function AuthPanel() {
    const dispatch = useDispatch();

    const { user, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const handleLogin = () => {
        dispatch(
            login({
                id: 1,
                name: "Mahfuj"
            })
        );
    };

    return (
        <div>
            {isAuthenticated ? (
                <>
                    <h2>Welcome, {user.name}</h2>

                    <button onClick={() => dispatch(logout())}>
                        Logout
                    </button>
                </>
            ) : (
                <button onClick={handleLogin}>
                    Login
                </button>
            )}
        </div>
    );
}