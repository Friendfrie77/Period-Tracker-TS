const PrivacyPage: React.FC = () =>{
   const content = (
   <>
   <title>Privacy policy</title>
    <main className="content-flex-row">
      <section className="content feature-section">
         <h1 className="center-align">Red Mood Diary Privacy Policy</h1>
         <h2>Effecitve Date: June 30, 2025 </h2>
         <p>Red Mood Diary (“we,” “our,” or “us”) respects your privacy. This Privacy Policy explains how we collect, use, and protect your information when you use our website or services.</p>
         <div>
            <h1>1. Information We Collect</h1>
            <ul>
               <li>1.<b>Personal Information</b>: We store any personal information that we collect during sign up. Please note if you are running the app locally we do not store any information on our servers.</li>
            </ul>
         </div>
         <div>
            <h1>2. How We Use Your Information</h1>
            <ul>
               <li>1.We do not sell any personal information to anyone.</li>
               <li>2. At any time you can request a copy of the data that we have stored for your account.</li>
               <li>3.<b>Dates:</b> Any dates collected by us are only used when doing the math to figure out when your next period will be.</li>
               <li>4.<b>Email:</b> We only use email for notifications or reseting password.</li>
               <li>5.<b>Phone number:</b> Phone numbers are only used for sending notifiactions, when you opt out they are deleted from our database.</li>
            </ul>
         </div>
         <div>
            <h1>3. Security</h1>
            
         </div>
      </section>
    </main>
   </>
   ) 
   return content;
}
export default PrivacyPage
