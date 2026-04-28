import "./header.css"
import { Sun } from "lucide-react";

export default function Header() {
    return (
        <header>
            <div className="header container">
                <a href="">MUM</a>
                <div className="flex header_right">
                    <nav className="navigation flex">
                        <a href="#about">About</a>
                        <a href="#testimonials">Testimonials</a>
                        <a href="#contact">Contact</a>
                        <a href="#skills">Skills</a>
                        <a href=""></a>
                    </nav>
                    <div className="flex import">
                        <Sun />
                        <button className="header_btn">download</button>
                    </div>
                </div>
            </div>
        </header>
    )
}
