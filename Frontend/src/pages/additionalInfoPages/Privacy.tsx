import UserAccountModals from "../../components/layout/UserAccountModals";
const PrivacyPage: React.FC = () =>{
   const content = (
   <>
   <title>Privacy policy</title>
    <main className="content-flex-row">
      <section className="content box-padding">
         <h1 className="center-align">Red Mood Diary Privacy Policy</h1>
         <div className='privacy-div'>
            <h2>Table of Contents</h2>
            <ol>
               <li><a className="privacy-contents" href="#collect">Information We Collect</a></li>
               <li><a className="privacy-contents" href="#use">How We Use Your Information</a></li>
               <li><a className="privacy-contents" href="#retention">Data Retention</a></li>
               <li><a className="privacy-contents" href="#security">Security</a></li>
               <li><a className="privacy-contents" href="#rights">Your Rights</a></li>
               <li><a className="privacy-contents" href="#childrens">Childrens Privacy</a></li>
               <li><a className="privacy-contents" href="#storage">Cookies and Local Storage</a></li>
               <li><a className="privacy-contents" href="#changes">Changes to This Policy</a></li>
            </ol>
         </div>
         <h3>Effective Date: June 30, 2025 </h3>
         <p>Red Mood Diary (“we,” “our,” or “us”) respects your privacy. This Privacy Policy explains how we collect, use, and protect your information when you use our website or services.</p>
         <div className="privacy-div" id="collect">
            <span>1. Information We Collect</span>
            <ol>
               <li><b>Personal Information</b>: We store any personal information that we collect during sign up. Please note if you are running the app without an account none of your data gets sent to our servers.</li>
            </ol>
         </div>
         <div className="privacy-div" id="use">
            <span>2. How We Use Your Information</span>
            <ol>
               <li>We do not sell any personal information to anyone.</li>
               <li>At any time you can request a copy of the data that we have stored for your account.</li>
               <li><b>Dates:</b> Any dates collected by us are only used when doing the math to figure out when your next period will be.</li>
               <li><b>Email:</b> We only use email for notifications or resetting password.</li>
               <li><b>Phone number:</b> Phone numbers are only used for sending notifications, when you opt out from notifcations they are deleted from our database.</li>
            </ol>
         </div>
         <div className="privacy-div" id="retention">
            <span>3. Data Retention</span>
            <p>We retain your personal data only as long as your account is active or as needed to provide services. You may delete your account at any time, which permanently removes your data from our systems.</p>
         </div>
         <div className="privacy-div" id='security'>
            <span>4. Security</span>
            <ol>
               <li>All data sent and received to us is fully encrypted.</li>
               <li>We use reasonable technical and organizational safeguards to protect your information.</li>
               <li>Administrative access is limited to the application owner and used only for maintenance and support.</li>
            </ol>
         </div>
         <div className="privacy-div" id='rights'>
            <span>5. Your Rights</span>
            <ol>
               <li>Access your data</li>
               <li>Correct inaccurate data</li>
               <li>Request deletion of your data</li>
               <li>Download a copy of your data</li>
            </ol>
         </div>
         <div className="privacy-div" id='childrens'>
            <span>6. Childrens Privacy</span>
            <p>Red Mood Diary is not intended for children under 13. <br/> We do not knowingly collect personal information from children.</p>
         </div>
         <div className="privacy-div" id='storage'>
            <span>7. Cookies and Local Storage</span>
            <p>We use local storage or cookies only for authentication and app functionality. <br/>We do not use advertising or tracking cookies.</p>
         </div>
         <div className="privacy-div changes" id='changes'>
            <span>8. Changes to This Policy</span>
            <p>We may update this Privacy Policy from time to time. <br/> Changes will be posted on this page with an updated effective date.</p>
         </div>
      </section>
      <UserAccountModals></UserAccountModals>
    </main>
   </>
   ) 
   return content;
}
export default PrivacyPage
