import UserAccountModals from "../../components/layout/UserAccountModals";
const Docker : React.FC = () =>{
    const content = (
    <>
    <title>Docker Setup Guide</title>
    <main className="flex-col">
        <h1 className="text-align-center">Docker Setup Guide</h1>
        <section className="feature-section">
            <div className="content info-card light-text-color" style={{backgroundColor: '#241e4e'}}>
                    <h2 className="text-align-center">Introduction</h2>
                    <p>Below is a guide on how to the Red Moon Diary running using Docker Compose to allow you to self-host the web application. This allows you to keep your data private, while still having the ability to view it from outside of one device like our local mode.</p>
                    <p>If you would like to review the code that will be running it can be found <a href="https://github.com/Friendfrie77/Period-Tracker-TS" target="_blank">here</a>.</p>
                <div>
                    <h2>This guide will cover the following:</h2>
                    <ol>
                        <li>A overview of the requirements to self-host.</li>
                        <li>The guide on how to setup the file including and downloadable file to get you started.</li>
                        <li>A guide on getting you up and running</li>
                    </ol>
                </div>
            </div>
        </section>
        <section className="content">
        </section>
    </main>
    </>
    )
    return content
}
export default Docker;