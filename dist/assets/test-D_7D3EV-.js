import{d as s,r as l}from"./index-G0SlTapX.js";function o(e){if(typeof e=="string"){var r=e.split("-");return r.length===3?[r[1],r[2],r[0]].join("-"):e}var t=new Date(e),a=""+(t.getMonth()+1),n=""+t.getDate(),i=t.getFullYear();return a.length<2&&(a="0"+a),n.length<2&&(n="0"+n),[a,n,i].join("-")}let d={name:"test-form-generator",version:"0.0.0",form:[{type:"comment",html:`
            <div class="card header-card">
                <h1>Test Form Generator Config</h1>
                <p class="body-text">
                    Blah Blah Blah
                </p>

                <div class="sub-card sub-card--info">
                    <p>
                    <strong>Security Notice:</strong>
                    Everything runs locally in your browser, meaning your data doesn't get sent anywhere. This app is
                    <a href="https://github.com/officiallyemma/form-generator.changeyourname.mn" target="_blank" rel="noopener">open source</a>.
                    </p>
                </div>
`},{type:"section",headerText:"1. Current Legal Name",headerIcon:"person",fields:[{id:"currentFirstName",label:"Current Legal First Name",supportingText:"As shown on official documents",type:"text"},{id:"currentMiddleName",label:"Current Legal Middle Name",supportingText:"Leave blank if none",type:"text"},{id:"currentLastName",label:"Current Legal Last Name",supportingText:"As shown on official documents",type:"text"}]},{type:"section",headerText:"2. New Legal Name",headerIcon:"badge",fields:[{id:"newFirstName",label:"New First Name",supportingText:"Your chosen first name",type:"text"},{id:"newMiddleName",label:"New Middle Name",supportingText:"Leave blank if none",type:"text"},{id:"newLastName",label:"New Last Name",supportingText:"Your chosen last name",type:"text"}]},{type:"comment",html:`

                <div class="card">
                    <div class="sub-card sub-card--warning">
                        <h2>Don't Sue Me</h2>
                        <p>
                            <strong>Important Disclaimer:</strong>
                        </p>
                        <p>
                            By using this tool, you agree that the creator of this website is not liable for any consequences arising from your use of the generated documents.
                        </p>

                    </div>
                </div>
        `},{type:"section",headerText:"5. Legal Signature",headerIcon:"signature",fields:[{id:"legallyBindingSignature",label:"Legally Binding Signature",supportingText:"This may be your new legal name",type:"text"}]},{type:"footer",html:`<div class="footer card">
        <!-- <hr> -->
        <p>
          <i>
            <u>
              Dedicated to
              <b>Sara Millerey González</b>
              , whose life and death calls us to justice.
            </u>
          </i>
          🧱
          <br />
          I'm not a lawyer, and this isn't legal advice &mdash; double-check everything with official sources.
          <br />
          <a href="https://github.com/qwazwsx/form-generator.changeyourname.mn" target="_blank" rel="noopener"> View source on GitHub </a>
          .
          <br />
          <a href="https://form-generator.changeyourname.mn/" target="_blank" rel="noopener"> Name Change Form Generator </a>
          &copy; 2026 by
          <a href="https://zimbin.ski" target="_blank" rel="noopener">Emma Zimbinski</a>
          is licensed under
          <a href="https://www.gnu.org/licenses/gpl-3.0.en.html">GNU GPL 3.0+.</a>
        </p>
      </div>`}],documents:[{path:"/",name:"NAM102_Application_for_Name_Change.pdf",btnText:"Form NAM102 (Application for Name Change)",btnIcon:"description",inputFields:["currentFirstName","currentMiddleName","currentLastName","newFirstName","newMiddleName","newLastName","legallyBindingSignature"],pdfFields:{fullname:"text",first:"text",middle:"text",last:"text",first1:"text",middle1:"text",last1:"text",newfirst:"text",newmiddle:"text",newlast:"text",newfirst1:"text",newmiddle1:"text",newlast1:"text",fullname1:"text",signature:"text"},build:e=>({fullname:`${e.currentFirstName??""} ${e.currentMiddleName??""} ${e.currentLastName??""}`,first:e.currentFirstName??"",middle:e.currentMiddleName??"",last:e.currentLastName??"",first1:e.currentFirstName??"",middle1:e.currentMiddleName??"",last1:e.currentLastName??"",newfirst:e.newFirstName??"",newmiddle:e.newMiddleName??"",newlast:e.newLastName??"",newfirst1:e.newFirstName??"",newmiddle1:e.newMiddleName??"",newlast1:e.newLastName??"",date:o(new Date),fullname1:`${e.newFirstName??""} ${e.newMiddleName??""} ${e.newLastName??""} (${e.currentFirstName??""} ${e.currentMiddleName??""} ${e.currentLastName??""})`,signature:e.legallyBindingSignature})}],onload:()=>{},onGenerate:e=>{e.getPages().forEach(t=>{const{width:a,height:n}=t.getSize();t.drawText("DEMO DEMO DEMO DEMO DEMO",{x:5,y:n/2+300,size:50,color:l(.5,.1,.1),rotate:s(-45)})})}};export{d as default};
