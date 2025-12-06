import Navigation from "./Navigation.tsx";
import {useContext} from "react";
import {SWContext} from "../utils/context.ts";

const Header = () => {
    const { heroName } = useContext(SWContext);
    return (
        <header className="rounded-t-3xl bg-grey">
            <Navigation/>
            <h1 className="text-center text-4xl py-6">{heroName}</h1>
        </header>
    )
}

export default Header;