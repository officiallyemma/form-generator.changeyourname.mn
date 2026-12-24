
import { PDFDocument } from 'pdf-lib';
import { FormGeneratorConfig } from './Config';
// import.meta.glob('./plugins/**/*.js')
import { confettiSpecialEvent } from './ConfettiSpecialEvent';

async function load() {
    // if (window.location.pathname.split('/').length > 3) {
    //     alert('Invalid URL. Please check the URL and try again. Defaulting to Minnesota')
    //     window.location.href = '/minnesota'
    // }

    // if (window.location.pathname.endsWith('/') && window.location.pathname.length > 1) {
    //     window.location.href = window.location.pathname.slice(0, -1)
    // }

    let path = (new URLSearchParams(window.location.search)).get("state") ?? 'minnesota';
    return await import(`./imports/${path}.ts`).catch(() => {
        alert(`No configuration found for ${path}. Please check the URL and try again.`)
        // window.location.href = '/minnesota'

    })
}

document.addEventListener('DOMContentLoaded', async () => {
    // Initial check
    setTimeout(updateScrollScrim, 500);

    // Listen for scroll events
    window.addEventListener('scroll', updateScrollScrim);
    window.addEventListener('resize', updateScrollScrim);

    // hide back btn on embedded pages
    if (window.self !== window.top) {
        (document.querySelector('.app-bar-section a.back-button') as HTMLAnchorElement).style.display = 'none';
    }


    // ACCESSIBILITY WIDGET
    function loadSiennaScript(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            if (document.querySelector('script[src="sienna.min.js"]')) {
                resolve(false);
                return;
            }

            const script = document.createElement('script');
            script.src = 'sienna.min.js';
            script.defer = true;
            script.async = true;

            script.addEventListener('load', () => resolve(true));
            script.addEventListener('error', () => reject(new Error('Failed to load script')));

            document.head.appendChild(script);
        });
    }

    const accessibilityButton = document.querySelector('#accessibility') as HTMLElement;
    if (accessibilityButton) {
        accessibilityButton.addEventListener('click', (): void => {
            loadSiennaScript().then((didLoad: boolean) => {
                // setTimeout(() => {
                (document.querySelector('.asw-widget') as HTMLElement).style.display = 'block';
                (document.querySelector('.asw-widget a') as HTMLElement)?.click();

                if (didLoad) {
                    let settings = JSON.parse(localStorage.getItem('asw-user-settings') ?? '{ "states": {} }')
                    if (settings.states['contrast'] !== 'monochrome') {
                        (document.querySelector('button.asw-btn[data-key="monochrome"]') as HTMLElement)?.click();
                    }
                    if (!settings.states['stop-animations']) {
                        (document.querySelector('button.asw-btn[data-key="stop-animations"]') as HTMLElement)?.click();
                    }
                } else {
                    (document.querySelector('button.asw-btn[data-key="monochrome"]') as HTMLElement)?.click();
                    (document.querySelector('button.asw-btn[data-key="stop-animations"]') as HTMLElement)?.click();
                }

                //     (document.querySelector('button.asw-btn[data-key="monochrome"]') as HTMLElement)?.click();
                //     (document.querySelector('button.asw-btn[data-key="stop-animations"]') as HTMLElement)?.click();
                // }, 1500)
            });
        });
    }

    let Config: FormGeneratorConfig = (await load()).default;
    document.fonts.ready.then(async () => {
        // wait for md custom elements to be defined before we render form elements
        await customElements.whenDefined('md-outlined-select');
        await customElements.whenDefined('md-outlined-text-field');
        Config.form.forEach(section => {
            if (section.type === 'comment') {
                document.querySelector('#materialForm')?.insertAdjacentHTML('beforeend', section.html);
                return;
            }

            if (section.type === 'footer') {
                document.querySelector('#container')?.insertAdjacentHTML('beforeend', section.html);
                return;
            }
            // render form sections
            let html = `
                <div class="card guide-section id-${section.headerIcon}">
                    <div class="section-header">
                        <span class="material-symbols-outlined section-icon">${section.headerIcon}</span>
                        <h2>${section.headerText}</h2>
                    </div>
                    <div class="section-content">
                        <div class="form-grid">
            ${(section.type === 'section') ? section.fields.map(field => {
                return field.type === 'select' ?
                    `<md-outlined-select type="search" id="${field.id}" label="${field.label}" supporting-text="${field.supportingText}" autocomplete="off" serialize>
                        <md-select-option aria-label="blank"></md-select-option> 
                            ${(field.options) ? field.options.map(option => `<md-select-option value="${option.value}">${option.label}</md-select-option>`).join('') : ''}
                    </md-outlined-select>`
                    :
                    `<md-outlined-text-field id="${field.id}" label="${field.label}" type="${field.type}" supporting-text="${field.supportingText}" autocomplete="off" serialize></md-outlined-text-field>`
            }).join('') : ''
                }
                        </div>
        </div>
        </div>
            `
            document.querySelector('#materialForm')?.insertAdjacentHTML('beforeend', html);
        });


        // patch ios rendering bug
        if (isMobile()) {
            document.querySelectorAll('md-outlined-text-field[type="date"]').forEach((element, index) => {
                (element as HTMLInputElement).value = '1999-01-01';
            });
        }

        async function getCounter() {
            let counterValue = await (await fetch("/counter")).text();
            return counterValue?.length >= 100 ? NaN : counterValue ?? NaN;
        }

        // render document buttons
        document.querySelector('#materialForm')?.insertAdjacentHTML('beforeend', `
        <div class= "card guide-section">
        <div class="section-header" >
    <span class="material-symbols-outlined section-icon"> download </span>
    <h2> Securely Generate Your Forms </h2>
    </div>
    <div class= "section-content" >
    <div class="sub-card sub-card--highlight">
    <p>
    Click ${Config.documents.length > 1 ? "each button" : "the button"} below to sign and download your completed forms.
                            Make sure all information above is correct before proceeding.
                        </p>
    </div>
    </div>
    <div class= "button-group">
    ${Config.documents.map(doc => `
                    <md-filled-button class="submit" id="submit-${doc.name}" value="" has-icon="">
                        <span class="material-symbols-outlined" slot="icon">${doc.btnIcon}</span>
                        ${doc.btnText}
                    </md-filled-button>
            `).join('')
            }
    </div>
    <div class= "sub-card counter-card">
    <p>${await getCounter()} forms generated since 2025</p>
    </div>

    </div>
        `);


        Config.documents.forEach(doc => {
            document.getElementById(`submit-${doc.name}`)?.addEventListener('click', async () => {
                if (confettiSpecialEvent) confettiSpecialEvent();
                const data: { [key: string]: any } = {};

                document.querySelectorAll(`#materialForm [serialize]`).forEach((input: Element) => {
                    data[input.id] = (input as HTMLInputElement).value;
                });

                let pdfFields = doc.build(data);

                // Fetch the PDF with form fields
                // TODO: do this on page load so user can turn on airplane mode while generating PDFs as a form of security theatre /shrug
                const formUrl = `./${doc.path}${doc.name}`;
                const formPdfBytes = await fetch(formUrl).then((res) => res.arrayBuffer());

                // Load a PDF with form fields
                const pdfDoc = await PDFDocument.load(formPdfBytes);

                // Get the form containing all the fields
                const form = pdfDoc.getForm();

                try {
                    Object.keys(doc.pdfFields).forEach(key => {
                        if (doc.pdfFields[key] === 'text') {
                            form.getTextField(key).setText(pdfFields[key] || '');
                        } else if (doc.pdfFields[key] === 'checkbox') {
                            if (pdfFields[key]) {
                                form.getCheckBox(key).check();
                            } else {
                                form.getCheckBox(key).uncheck();
                            }

                        }
                    })

                    // pass  object to Config for additional custom PDF manipulation
                    Config?.onGenerate?.(pdfDoc);

                } catch (e) {
                    console.error(`Error filling PDF form: ${e}`);
                    alert('An error occurred while generating the PDF form. Sorry! Please try again later or email me (emma@zimbin.ski) if the problem persists.');
                    return;
                }

                if (!Config.demo) {
                    fetch('/increment', { method: 'POST' }).catch(err => {
                        console.error('Failed to increment counter:', err);
                    });
                }

                // Serialize the PDFDocument to bytes (a Uint8Array)
                const pdfBytes = await pdfDoc.save();

                const blob = new Blob([pdfBytes as unknown as ArrayBuffer], { type: 'application/pdf' });
                var fileURL = URL.createObjectURL(blob);
                var a = document.createElement("a");
                a.href = fileURL;
                a.download = `${doc.name}`;
                a.click();

                if (window.innerWidth > 768 || window.self !== window.top) {
                    window.open(fileURL, '_blank');
                }
            });
        })


        console.log('onload')
        // call manifest for additional onload behavior
        // setTimeout(() => {
        Config?.onload?.();
        // }, 500)

        document.body.classList.remove('loading');
    });
});


function isMobile() {
    return /Mobi|Android/i.test(navigator.userAgent) || window.matchMedia("(max-width: 768px)").matches;
}

// SCROLL INDICATOR SCRIM
const scrollScrim = document.getElementById('scrollScrim') as HTMLElement;

function updateScrollScrim(): void {
    if (!scrollScrim) return;

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // Hide scrim if user has scrolled down or if near bottom of page
    const scrollThreshold = 100; // Hide after scrolling 100px
    const nearBottom = (scrollTop + windowHeight) >= (documentHeight - 200);

    if (scrollTop > scrollThreshold || nearBottom) {
        scrollScrim.classList.add('hidden');
        document.querySelector('.headline-container p')?.classList.add('hidden');
    } else {
        scrollScrim.classList.remove('hidden');
        document.querySelector('.headline-container p')?.classList.remove('hidden');
    }
}