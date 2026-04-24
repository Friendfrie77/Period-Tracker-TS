import PageFade from "./PageFade";
import LoginModal from "../modal/LoginModal";
import RegisterModal from "../modal/RegisterModal";
import LocalModal from "../modal/LocalModal";
import { useOpenModals } from "../../hooks/useOpenModals";
const UserAccountModals: React.FC = () =>{
    const {loginModalOpen, registerModalOpen, localModalOpen} = useOpenModals();
    const content =(
        <>
            {loginModalOpen &&
                <PageFade>
                    <LoginModal />
                </PageFade>
            }
            {registerModalOpen &&
                <PageFade>
                    <RegisterModal />
                </PageFade>
            }
            {localModalOpen &&
                <PageFade>
                    <LocalModal />
                </PageFade>
            }
        </>
    )
    return content;
}
export default UserAccountModals;