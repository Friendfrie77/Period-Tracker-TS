import UserAccountModals from "../../components/layout/UserAccountModals"
const FAQ: React.FC = () =>{
    const content = (
        <>
        <title>Frequently Asked Questions</title>
        <main className="content-flex-row">
            <section className="content box-padding">
                <h1 className="center-align">Red Moon Diary FAQ</h1>
                <p>Below are some of the frequently asked questions about the Red Moon Diary Period Application.</p>
            </section>
            <UserAccountModals></UserAccountModals>
        </main>
        </>
    )
    return content
}
export default FAQ