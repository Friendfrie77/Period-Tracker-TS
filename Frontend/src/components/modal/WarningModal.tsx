import { useOpenModals } from "../../hooks/useOpenModals";
import useAuth from "../../hooks/useAuth";
import { AiOutlineClose } from "react-icons/ai";
interface warningModelProps{
    role:string
}
const WarningModel: React.FC<warningModelProps> = ({role}) => {
    const {toggleWarningCall} = useOpenModals();
    const {logout, deleteAccount} = useAuth();
    const toggleModalClosed = () =>{
        toggleWarningCall();
    }
    const deleteUserAccount = (role:string) =>{
        if(role != 'user'){
            deleteAccount(role)
        }
        toggleModalClosed()
    }
    console.log(role)
    const content = (
        <div className="modal-box">
            <AiOutlineClose onClick={toggleWarningCall} className="exit-button right-align"></AiOutlineClose>
            <h1>Are you sure you want to delete your account?</h1>
            <p>Please note all your data will be deleted and there is no way to reverse this.</p>
            <div>
                <button className="button" onClick={() => deleteUserAccount(role)}>Yes</button>
                <button className="button" onClick={toggleModalClosed}>No</button>
            </div>
        </div>
    )
    return content
}

export default WarningModel