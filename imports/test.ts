import { PDFDocument, PDFForm, rgb, degrees } from "pdf-lib";
import type { FormGeneratorConfig } from "../Config"

// we can use javascript to dynamically generate form content
// in this example, we use JS to format a date string
function formatDate(date: string | Date) {
    // turn "YYYY-MM-DD" into "MM-DD-YYYY"
    if (typeof date === 'string') {
        var parts = date.split('-');
        if (parts.length === 3) {
            return [parts[1], parts[2], parts[0]].join('-');
        } else {
            return date;
        }
    }

    // otherwise assume it's a Date object
    var d = new Date(date),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear()

    if (month.length < 2)
        month = '0' + month;
    if (day.length < 2)
        day = '0' + day;

    return [month, day, year].join('-');
}

// we start with our config
let Config: FormGeneratorConfig = {
    name: "test-form-generator",
    version: "0.0.0",
    // `form` defines what questions we ask the user
    form: [
        // each object in this form can be 
        // 1) a comment, which is just HTML 
        // 2) a section, which defines form <input>'s, or 
        // 3) a footer, which is placed at the end of the page
        {
            type: "comment",
            html: `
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
`,
        },
        // we define our first form section, here we generate a card with 3 <inputs>
        {
            type: "section",
            headerText: "1. Current Legal Name",
            headerIcon: "person",
            fields: [
                {
                    id: "currentFirstName",
                    label: "Current Legal First Name",
                    supportingText: "As shown on official documents",
                    type: "text",
                },
                {
                    id: "currentMiddleName",
                    label: "Current Legal Middle Name",
                    supportingText: "Leave blank if none",
                    type: "text",
                },
                {
                    id: "currentLastName",
                    label: "Current Legal Last Name",
                    supportingText: "As shown on official documents",
                    type: "text",
                }
            ],
        },
        {
            type: "section",
            headerText: "2. New Legal Name",
            headerIcon: "badge",
            fields: [
                {
                    id: "newFirstName",
                    label: "New First Name",
                    supportingText: "Your chosen first name",
                    type: "text",
                },
                {
                    id: "newMiddleName",
                    label: "New Middle Name",
                    supportingText: "Leave blank if none",
                    type: "text",
                },
                {
                    id: "newLastName",
                    label: "New Last Name",
                    supportingText: "Your chosen last name",
                    type: "text",
                },
            ],
        },
        // there should always be a disclaimer of liability
        {
            type: "comment",
            html: `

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
        `,
        },
        {
            type: "section",
            headerText: "5. Legal Signature",
            headerIcon: "signature",
            fields: [
                {
                    id: "legallyBindingSignature",
                    label: "Legally Binding Signature",
                    supportingText: "This may be your new legal name",
                    type: "text",
                },
            ],
        },
        // keep the dedication 
        {
            type: 'footer',
            html: `<div class="footer card">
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
      </div>`
        }
    ],
    documents: [
        {
            path: "/",
            name: "NAM102_Application_for_Name_Change.pdf",
            btnText: "Form NAM102 (Application for Name Change)",
            btnIcon: "description",
            inputFields: [
                "currentFirstName",
                "currentMiddleName",
                "currentLastName",
                "newFirstName",
                "newMiddleName",
                "newLastName",
                "legallyBindingSignature"
            ],
            pdfFields: {
                fullname: "text",
                first: "text",
                middle: "text",
                last: "text",
                first1: "text",
                middle1: "text",
                last1: "text",
                newfirst: "text",
                newmiddle: "text",
                newlast: "text",
                newfirst1: "text",
                newmiddle1: "text",
                newlast1: "text",
                fullname1: "text",
                signature: "text",
            },
            build: (data) => {
                return {
                    fullname: `${data.currentFirstName ?? ''} ${data.currentMiddleName ?? ''} ${data.currentLastName ?? ''}`,
                    first: data.currentFirstName ?? '',
                    middle: data.currentMiddleName ?? '',
                    last: data.currentLastName ?? '',
                    first1: data.currentFirstName ?? '',
                    middle1: data.currentMiddleName ?? '',
                    last1: data.currentLastName ?? '',
                    newfirst: data.newFirstName ?? '',
                    newmiddle: data.newMiddleName ?? '',
                    newlast: data.newLastName ?? '',
                    newfirst1: data.newFirstName ?? '',
                    newmiddle1: data.newMiddleName ?? '',
                    newlast1: data.newLastName ?? '',

                    date: formatDate(new Date()),
                    fullname1: `${data.newFirstName ?? ''} ${data.newMiddleName ?? ''} ${data.newLastName ?? ''} (${data.currentFirstName ?? ''} ${data.currentMiddleName ?? ''} ${data.currentLastName ?? ''})`,
                    signature: data.legallyBindingSignature,

                };
            },
        }
    ],
    onload: () => {

    },
    onGenerate: (doc: PDFDocument) => {
        const pages = doc.getPages()
        pages.forEach(page => {
            const { width, height } = page.getSize()
            page.drawText('DEMO DEMO DEMO DEMO DEMO', {
                x: 5,
                y: height / 2 + 300,
                size: 50,
                color: rgb(0.5, 0.1, 0.1),
                rotate: degrees(-45),
            })


        })
    },
};

export default Config