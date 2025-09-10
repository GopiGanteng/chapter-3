"use client"


import { ButtonSuccess, ButtonWarning, ButtonDanger, SUccessOutline, DangerOutline, OutlineInfo } from "../../component/button";


const TestButton = () => {
   return(
       <div className="m-10">
           <ButtonSuccess type="button" onClick={() => alert("Success button clicked!")}>
               Success Button
           </ButtonSuccess>
           <ButtonWarning type="button" className="ml-2" onClick={() => alert("Warning button clicked!")}>
               Warning Button
           </ButtonWarning>
           <ButtonDanger type="button" className="ml-2" onClick={() => alert("Danger button clicked!")}>
               Danger Button
           </ButtonDanger>
           <SUccessOutline type="button" className="ml-2" onClick={() => alert("Outline button clicked!")}>
               Success Outline
           </SUccessOutline>
           <DangerOutline type="button" className="ml-2" onClick={() => alert("Outline button clicked!")}>
               Danger Outline
           </DangerOutline>
           <OutlineInfo type="button" className="ml-2" onClick={() => alert("Outline button clicked!")}>
               Info Outline
           </OutlineInfo>
       </div>
   )
}


export default TestButton;