import { AlertDanger, AlertInfo, AlertSuccess, AlertWarning } from "@/component/alert";


const TestAlert = () => {
   return(
       <div className="m-10">
           <AlertInfo title="Test Alert" type="info">
               This is a test alert
           </AlertInfo>

           <AlertSuccess title="Test Alert" type="success">
               This is a test alert
           </AlertSuccess>

           <AlertWarning title="Test Alert" type="warning">
               This is a test alert
           </AlertWarning>

           <AlertDanger title="Test Alert" type="danger">
               This is a test alert
           </AlertDanger>
       </div>
   )
}


export default TestAlert;
