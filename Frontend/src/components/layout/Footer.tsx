import { useLocation } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useOpenModals } from '../../hooks/useOpenModals';
import useUserInfo from "../../hooks/useUserInfo";

const Footer: React.FC = () =>{
    const {isAuth} = useUserInfo()
    const {toggleLoginCall, toggleRegisterCall, toggleLocalModal} = useOpenModals();
    // const location = useLocation()
    const year: number = new Date().getFullYear();
    const footer = (
        <footer aria-label="Main Footer">
            {!isAuth() ?(
                <>
                <section className="footer-info">
                    <div className="footer-info-section flex-center">
                        <span>About</span>
                        <ul className="footer-info-ul ">
                            <li><NavLink to="/privacy">Private Policy</NavLink></li>
                            <li><NavLink to="/">FAQ</NavLink></li>
                            <li><NavLink to="/localaccountinfo">Local Account FAQ</NavLink></li>
                        </ul>
                    </div>
            
                        <div className="footer-info-section flex-center">
                            <span>Account Control</span>
                            <ul className="footer-info-ul">
                                <li><button className="footer-info-button" onClick={toggleLoginCall}>Login</button></li>
                                <li><button className="footer-info-button" onClick={toggleRegisterCall}>Register</button></li>
                                <li><button className="footer-info-button" onClick={toggleLocalModal}>Local Account</button></li>
                                <li><button className="footer-info-button">Demo</button></li>
                            </ul>
                        </div>
                </section>
                <span>&copy; {year} <a href='albertfriend.dev' target='_blank' rel = 'noopener noreferrer'>Red Moon Diary</a></span>
                </>
            ) : 
            <>
                <span>&copy; {year} <a href='albertfriend.dev' target='_blank' rel = 'noopener noreferrer'>Red Moon Diary</a></span>
                <section>
                    <NavLink to="/privacy" className='footer-link'>Private Policy</NavLink>
                    <NavLink to="/faq" className='footer-link'>FAQ</NavLink>
                </section>
            </>}
        </footer>
    )
    return footer;
}
export default Footer