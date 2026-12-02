import Cart from "../features/cart/Cart";
import AuthPanel from "../features/auth/AuthPanel";

export default function Home() {
    return (
        <main>
            <AuthPanel />
            <hr/>
            <Cart />
        </main>
    );
}