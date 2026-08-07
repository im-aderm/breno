import React from 'react';

export default function Page() {
  return (
    <main className="main-wrapper is-glean-live-may"><section id="register-now" className="section_live-may_hero"><div className="page-padding"><div className="container-xmedium"><div className="live-may_hero_wrap"><div className="live-may_hero_left-wrap"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4b947a739e6788b74bd0f_Glean%20LIVE%20May%20Logo.webp" loading="lazy" sizes="100vw" srcSet="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4b947a739e6788b74bd0f_Glean%20LIVE%20May%20Logo-p-500.webp 500w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4b947a739e6788b74bd0f_Glean%20LIVE%20May%20Logo-p-800.webp 800w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4b947a739e6788b74bd0f_Glean%20LIVE%20May%20Logo-p-1080.webp 1080w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4b947a739e6788b74bd0f_Glean%20LIVE%20May%20Logo.webp 1233w" alt="" className="live-may_hero_logo"/><div className="hide w-embed"><style dangerouslySetInnerHTML={{ __html: `
.live-dec_heading_gradient {
  /* tune these */
  --speed: 2.5s;          /* slower/faster */
  --period: 400px;      /* width of one repeating cycle */

  background: repeating-linear-gradient(
    90deg,
    #ff7e4c 0,
    #343ced 25%,
    #8151f5 50%,
    #e16bff 75%,
    #ff7e4c 100%         /* same as start color to tile cleanly */
  );
  background-size: var(--period) 100%;
  animation: gradient-scroll var(--speed) linear infinite;

  /* for gradient text */
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  will-change: background-position;
}

@keyframes gradient-scroll {
  from { background-position: 0 50%; }
  to   { background-position: var(--period) 50%; } /* wraps perfectly */
}

/* Date text inside toggles */
.live-may_hero_form_toggle_time {
  display: inline-block;
  max-width: 0;
  opacity: 0;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: middle;
  transition: max-width 0.35s ease, opacity 0.25s ease, margin 0.35s ease;
  margin-left: 0;
}

/* Expand only when parent toggle is active */
.is-active .live-may_hero_form_toggle_time {
  max-width: 200px; /* ceiling — adjust if text is longer */
  opacity: 1;
  margin-left: 6px;
}
  
  .live-may_hero_form_top_toggle-wrap {
  display: flex;
  align-items: center;
}

.live-may_hero_form_top_toggle {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.live-may_hero_form_top_toggle.is-active {
  flex: 0 0 auto;
  overflow: visible;
}
` }} /></div><h1 className="product-heading-medium text-color-blue-gradient">Inside the Agent Development Lifecycle</h1><div className="margin-top margin-xsmall"><p className="live-may_hero_subtext">Watch our latest Arvix:LIVE to drive meaningful AI ROI and avoid agent sprawl before it takes hold.</p></div></div><div className="live-may_hero_right-wrap"><div className="live-may_hero_form_bottom-wrapper"><div id="na-form" className="live-may_hero_toggle-form-wrap is-1"><div className="margin-bottom margin-xxsmall"><h2 className="heading-xsmall-new">Watch now</h2></div><div className="demo-25_form-embed w-embed w-script">
<script src="//get.glean.com/js/forms2/js/forms2.min.js" dangerouslySetInnerHTML={{ __html: `` }} />


<form id="mktoForm_1961"></form>
<script dangerouslySetInnerHTML={{ __html: `
MktoForms2.loadForm("//get.glean.com", "626-JWX-444", 1961, function(form) {

    // Function to update placeholder for 'NumberOfEmployees' field
    function updateNumberOfEmployeesPlaceholder() {
        var numberOfEmployeesField = form.getFormElem().find('select[name="NumberOfEmployees"]');
        if (numberOfEmployeesField.length) {
            numberOfEmployeesField.find('option[value=""]').text('Company Size');
        }
    }

    // Function to update placeholder for 'Country' field
    function updateCountryPlaceholder() {
        var countryField = form.getFormElem().find('select[name="Country"]');
        if (countryField.length) {
            countryField.find('option[value=""]').text('Country');
        }
    }

    // Set up a MutationObserver to detect when the fields are added
    var formElement = form.getFormElem()[0]; // Get the DOM element of the form
    var observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            mutation.addedNodes.forEach(function(node) {
                if (node.querySelector) {
                    // Check if 'NumberOfEmployees' field was added
                    if (node.querySelector('select[name="NumberOfEmployees"]')) {
                        updateNumberOfEmployeesPlaceholder();
                    }
                    // Check if 'Country' field was added
                    if (node.querySelector('select[name="Country"]')) {
                        updateCountryPlaceholder();
                    }
                }
            });
        });
    });

    // Start observing the form for changes
    observer.observe(formElement, { childList: true, subtree: true });

    // Check and update the placeholders immediately if the fields are already present
    updateNumberOfEmployeesPlaceholder();
    updateCountryPlaceholder();

    // Observe changes in the form when an email is entered
    form.getFormElem().on('change', 'input[name="Email"]', function() {
        // After email is entered, check and update placeholders again
        updateNumberOfEmployeesPlaceholder();
        updateCountryPlaceholder();
    });

    // Set UTM Value
    var utmFormValue = "glean-live-may-12-on-demand";

    // Populate the hidden field in the Marketo form
    form.addHiddenFields({
      utm_form__c: utmFormValue
    });

    //// If form submissions need to be tracked in VWO ////
    // Add onSuccess handler to do something after the form is successfully submitted
    form.onSuccess(function(values, followUpUrl) {
      // Add the following snippet to trigger this event
      window.VWO = window.VWO || [];
      VWO.event = VWO.event || function () {VWO.push(["event"].concat([].slice.call(arguments)))};
      VWO.event("marketoFormSubmission");

      // Return false to prevent the submission from redirecting to a Marketo thank you page.
      return true;
    });
});
` }} />


 <style dangerouslySetInnerHTML={{ __html: `
.mktoForm {
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
}

.mktoLabel {
	display: none !important;
	font-size: 16px !important;
	line-height: 140% !important;
	color: #0A0227 !important;
}

.mktoForm .mktoRequiredField .mktoAsterix {
	color: #EB5757 !important;
}

.mktoForm input[type=text],
.mktoForm input[type=email],
.mktoForm input[type=tel],
.mktoForm textarea.mktoField {
  font-family: Polysans Slim, sans-serif !important;
  font-weight: 400 !important;
  min-height: 60px !important;
  border-bottom: 1px solid #E1E1E1 !important;
  border-left: 1px solid #E1E1E1 !important;  /* Remove left border */
  border-right: 1px solid #E1E1E1 !important; /* Remove right border */
  border-top: 1px solid #E1E1E1 !important;    /* Remove top border */
  border-radius: 12px !important;
  box-shadow: none !important;
  padding: 20px 20px 20px 20px !important;
  color: #000000 !important;
  font-size: 20px !important;
  background-color: transparent !important; 
  width: 100% !important;
}

.mktoForm input[type=text]::placeholder,
.mktoForm input[type=email]::placeholder,
.mktoForm input[type=tel]::placeholder
.mktoForm textarea.mktoField::placeholder {
    color: #717171 !important; /* Change this to your desired placeholder color */
}

.mktoForm input[type=text]:focus-visible,
.mktoForm input[type=email]:focus-visible,
.mktoForm input[type=tel]:focus-visible,
.mktoForm textarea.mktoField:focus-visible,
.mktoForm select.mktoField {
    outline: none !important;
    background-color: transparent !important; 
}

.mktoForm select.mktoField {
  font-family: Polysans Slim, sans-serif !important;
  -webkit-appearance: none;
  width: 100% !important;
  min-height: 60px !important;
  border-bottom: 1px solid #E1E1E1 !important;
  border-left: 1px solid #E1E1E1 !important;  /* Remove left border */
  border-right: 1px solid #E1E1E1 !important; /* Remove right border */
  border-top: 1px solid #E1E1E1 !important;    /* Remove top border */
  border-radius: 12px !important;
  box-shadow: none !important;
  padding: 20px 20px 20px 20px !important;
  color: #717171 !important;
  font-size: 20px !important;
  background-color: transparent !important;
  background-image: url("https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/6414717ddefa7bec64c3fc9d_select-chevron.svg");
  background-repeat: no-repeat;
  background-position-x: 96%;
  background-position-y: 24px;
}

.mktoForm textarea.mktoField:focus-visible {
    /* background-color: #131bd4 !important; */
    outline-offset: 3px !important;
    outline: #131bd4 solid 1px !important;
}

.mktoForm .mktoButton {
  display: -webkit-box !important;
  display: -webkit-flex !important;
  display: -ms-flexbox !important;
  display: flex !important;
  padding: 0.75rem 2rem !important;
  -webkit-box-pack: center !important;
  -webkit-justify-content: center !important;
  -ms-flex-pack: center !important;
  justify-content: center !important;
  -webkit-box-align: center !important;
  -webkit-align-items: center !important;
  -ms-flex-align: center !important;
  align-items: center !important;
  border: 1px solid transparent !important;
  border-radius: 4rem !important;
  background: #D8FD49 !important;
  -webkit-transition: 250ms ease-in-out !important;
  transition: 250ms ease-in-out !important;
  color: #333 !important;
  font-size: 1.25rem !important;
  line-height: 1.4 !important;
  font-family: Polysans Neutral, sans-serif !important;
  font-weight: 400 !important;
  text-decoration: none !important;
  text-transform: capitalize !important;
  margin-left: 0 !important;
  margin-right: auto !important;
}

.mktoForm .mktoButton:hover {
	background: #C3FF9E !important;
}

.mktoForm .mktoButton:focus-visible {
    background: #c3ff9e !important;
    outline-offset: 3px !important;
    outline: #c3ff9e solid 1px !important;
}

.mktoForm .mktoFormRow .mktoHtmlText.mktoHasWidth {
  font-family: Polysans Neutral, sans-serif !important;
  font-weight: 400 !important;
  font-size: 12px !important;
  color: #828282 !important;
}

.mktoForm a {
  color: #838383 !important;
  text-decoration: underline !important;
}

.mktoForm .mktoOffset, .mktoForm .mktoGutter {
	display: none !important;
}

.mktoForm .mktoFieldWrap, 
.mktoForm .mktoFormCol {
	width: 100% !important;
  float: none !important;
  margin-bottom: 6px !important;
}

.mktoForm .mktoFormRow .mktoHtmlText.mktoHasWidth{
  line-height: 20px !important; 
  width: 100% !important;
}
.mktoForm a{
  text-decoration: none !important;
}
.mktoButtonRow{
 width: 100% !important;
}
.mktoForm .mktoError {
    position: unset;
}
.mktoForm .mktoError .mktoErrorMsg{
    margin-top: 0px;
    background-color: unset;
    background-image: none;
    border: none;
    box-shadow: none;
    color: #9f1300;
    font-size: 0.9em;
    text-shadow: none;
    max-width: 100%;
}
.mktoForm .mktoError .mktoErrorArrowWrap{
  display: none;
}
.mktoForm .mktoError .mktoErrorMsg .mktoErrorDetail {
    display: inline-block;
}
form.mktoForm textarea.mktoField:focus-visible{ 
  outline : none !important;
  outline-offset: 0px !important;
}

@media only screen and (max-width: 767px){
	.mktoForm select.mktoField{
    height:40px !important;
  }
  .mktoForm a{
    padding:0px !important; 
  }
  .form-container-inner form.mktoForm .mktoFormRow {
    width: 100% !important; 
  }
  .mktoForm .mktoFormRow {
    width: 100% !important;
  }
  .mktoForm .mktoFormRow .mktoRequiredField .mktoAsterix{
    float:right !important; 
  }
  .mktoForm .mktoFormRow:nth-of-type(2), .mktoForm .mktoFormRow:nth-of-type(7), .mktoForm .mktoFormRow:nth-of-type(8){
    width: 100% !important;
  }
  .mktoForm input[type=text],
  .mktoForm input[type=email],
  .mktoForm input[type=tel] {
    border-radius: 8px !important;
    padding: 14px !important;
    font-size: 16px !important;
  }
  .mktoForm textarea.mktoField {
    border-radius: 8px !important;
    padding: 14px !important;
    font-size: 16px !important;
  }
  .mktoForm select.mktoField {
    border-radius: 8px !important;
    padding: 14px !important;
    font-size: 16px !important;
  }
}
` }} /></div></div></div></div></div></div></div></section><section className="section_live-may_agents"><div className="page-padding z-index-2"><div className="container-xmedium"><div className="live-may_agents_wrap"><div className="live-may_vertical-line"></div><div className="live_speakers_inner-wrap"><div className="live-may_agents_filler-div"></div><div className="live-may_agents_grid"><h2 id="w-node-ccee8b2a-2b04-b7b0-5838-8b1fad521871-466a0631" className="heading-small-new">Where agents come to life</h2><p className="body-regular-new">Organizations are deploying agents across functions – few are seeing the ROI they expected.</p><p className="body-regular-new">At Arvix:LIVE, discover how a new development lifecycle approach creates a clear path from sprawling experiments to agents that deliver real impact.</p></div><div className="live-may_agents_filler-div"></div></div><div className="live-may_vertical-line"></div></div></div></div></section><section className="section_live-may_speakers"><div className="page-padding z-index-2"><div className="container-xmedium"><div className="live-may_agents_wrap"><div className="live-may_vertical-line"></div><div className="live_speakers_inner-wrap"><div className="live-may_attend_top-wrap"><h2 className="live-may_section_heading">Speakers</h2></div><div className="live_speakers_grid"><div className="live-may_speakers_card"><div className="live-may_speakers_card_img-wrap"><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0220f76bf575b538d82_Glean%20LIVE%20May%20Speaker%20card%20left%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_left-line"></div></div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f0c6f9c87bea3e09b_Group%202083937791.webp" loading="lazy" sizes="100vw" srcSet="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f0c6f9c87bea3e09b_Group%202083937791-p-500.webp 500w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f0c6f9c87bea3e09b_Group%202083937791-p-800.webp 800w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f0c6f9c87bea3e09b_Group%202083937791-p-1080.webp 1080w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f0c6f9c87bea3e09b_Group%202083937791-p-1600.webp 1600w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f0c6f9c87bea3e09b_Group%202083937791.webp 2000w" alt="" className="live-may_speakers_img"/><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0227ffadec6e686aa67_Glean%20LIVE%20May%20Speaker%20card%20right%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_right-line"></div></div></div><div className="live-may_speakers_card_divider-line"></div><div className="live-may_speakers_card_meta_wrap"><h3 className="live_speakers_name">Rohan Vora</h3><div className="live_speakers_role">Product Manager<br/>Arvix</div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e023c9ca5e8f188575a9_Glean%20LIVE%20May%20Speaker%20card%20bottom%20bg.svg" loading="lazy" alt="" className="live_speakers_card_meta_bg"/></div><div className="live-may_speakers_card_left-line"></div><div className="live-may_speakers_card_right-line"></div><div className="live-may_speakers_card_top-line"></div><div className="live-may_speakers_card_bottom-line"></div></div><div className="live-may_speakers_card"><div className="live-may_speakers_card_img-wrap"><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0220f76bf575b538d82_Glean%20LIVE%20May%20Speaker%20card%20left%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_left-line"></div></div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56e696e10ef680761ec_Group%202083937792.webp" loading="lazy" sizes="100vw" srcSet="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56e696e10ef680761ec_Group%202083937792-p-500.webp 500w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56e696e10ef680761ec_Group%202083937792-p-800.webp 800w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56e696e10ef680761ec_Group%202083937792-p-1080.webp 1080w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56e696e10ef680761ec_Group%202083937792-p-1600.webp 1600w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56e696e10ef680761ec_Group%202083937792.webp 2000w" alt="" className="live-may_speakers_img"/><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0227ffadec6e686aa67_Glean%20LIVE%20May%20Speaker%20card%20right%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_right-line"></div></div></div><div className="live-may_speakers_card_divider-line"></div><div className="live-may_speakers_card_meta_wrap"><h3 className="live_speakers_name">Selene Kim</h3><div className="live_speakers_role">Product Manager (Agents)<br/>Arvix</div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e023c9ca5e8f188575a9_Glean%20LIVE%20May%20Speaker%20card%20bottom%20bg.svg" loading="lazy" alt="" className="live_speakers_card_meta_bg"/></div><div className="live-may_speakers_card_left-line"></div><div className="live-may_speakers_card_right-line"></div><div className="live-may_speakers_card_top-line"></div><div className="live-may_speakers_card_bottom-line"></div></div><div className="live-may_speakers_card"><div className="live-may_speakers_card_img-wrap"><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0220f76bf575b538d82_Glean%20LIVE%20May%20Speaker%20card%20left%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_left-line"></div></div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f50087e93fc7606f6_Group%202083937793.webp" loading="lazy" sizes="100vw" srcSet="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f50087e93fc7606f6_Group%202083937793-p-500.webp 500w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f50087e93fc7606f6_Group%202083937793-p-800.webp 800w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f50087e93fc7606f6_Group%202083937793-p-1080.webp 1080w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f50087e93fc7606f6_Group%202083937793-p-1600.webp 1600w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69ded56f50087e93fc7606f6_Group%202083937793.webp 2000w" alt="" className="live-may_speakers_img"/><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0227ffadec6e686aa67_Glean%20LIVE%20May%20Speaker%20card%20right%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_right-line"></div></div></div><div className="live-may_speakers_card_divider-line"></div><div className="live-may_speakers_card_meta_wrap"><h3 className="live_speakers_name">Rich Archbold</h3><div className="live_speakers_role">SVP Agentic GTM Engineering<br/>Hubspot</div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e023c9ca5e8f188575a9_Glean%20LIVE%20May%20Speaker%20card%20bottom%20bg.svg" loading="lazy" alt="" className="live_speakers_card_meta_bg"/></div><div className="live-may_speakers_card_left-line"></div><div className="live-may_speakers_card_right-line"></div><div className="live-may_speakers_card_top-line"></div><div className="live-may_speakers_card_bottom-line"></div></div><div className="live-may_speakers_card"><div className="live-may_speakers_card_img-wrap"><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0220f76bf575b538d82_Glean%20LIVE%20May%20Speaker%20card%20left%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_left-line"></div></div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa714389c65dba30031cb_AnhThu%20Vuong.webp" loading="lazy" sizes="100vw" srcSet="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa714389c65dba30031cb_AnhThu%20Vuong-p-500.webp 500w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa714389c65dba30031cb_AnhThu%20Vuong-p-800.webp 800w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa714389c65dba30031cb_AnhThu%20Vuong.webp 1000w" alt="" className="live-may_speakers_img"/><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0227ffadec6e686aa67_Glean%20LIVE%20May%20Speaker%20card%20right%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_right-line"></div></div></div><div className="live-may_speakers_card_divider-line"></div><div className="live-may_speakers_card_meta_wrap"><h3 className="live_speakers_name">Anh Thu Vuong</h3><div className="live_speakers_role">AI Outcomes Manager<br/>Arvix</div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e023c9ca5e8f188575a9_Glean%20LIVE%20May%20Speaker%20card%20bottom%20bg.svg" loading="lazy" alt="" className="live_speakers_card_meta_bg"/></div><div className="live-may_speakers_card_left-line"></div><div className="live-may_speakers_card_right-line"></div><div className="live-may_speakers_card_top-line"></div><div className="live-may_speakers_card_bottom-line"></div></div><div className="live-may_speakers_card"><div className="live-may_speakers_card_img-wrap"><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0220f76bf575b538d82_Glean%20LIVE%20May%20Speaker%20card%20left%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_left-line"></div></div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa71427daa6bbfcfb9a30_Phil%20Burch.webp" loading="lazy" sizes="100vw" srcSet="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa71427daa6bbfcfb9a30_Phil%20Burch-p-500.webp 500w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa71427daa6bbfcfb9a30_Phil%20Burch-p-800.webp 800w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa71427daa6bbfcfb9a30_Phil%20Burch.webp 1000w" alt="" className="live-may_speakers_img"/><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0227ffadec6e686aa67_Glean%20LIVE%20May%20Speaker%20card%20right%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_right-line"></div></div></div><div className="live-may_speakers_card_divider-line"></div><div className="live-may_speakers_card_meta_wrap"><h3 className="live_speakers_name">Phil Burch</h3><div className="live_speakers_role">Principal Product Marketing Manager<br/>Arvix</div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e023c9ca5e8f188575a9_Glean%20LIVE%20May%20Speaker%20card%20bottom%20bg.svg" loading="lazy" alt="" className="live_speakers_card_meta_bg"/></div><div className="live-may_speakers_card_left-line"></div><div className="live-may_speakers_card_right-line"></div><div className="live-may_speakers_card_top-line"></div><div className="live-may_speakers_card_bottom-line"></div></div><div className="live-may_speakers_card"><div className="live-may_speakers_card_img-wrap"><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0220f76bf575b538d82_Glean%20LIVE%20May%20Speaker%20card%20left%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_left-line"></div></div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa7147390a63ef6ff733e_Blair%20Hanley.webp" loading="lazy" sizes="100vw" srcSet="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa7147390a63ef6ff733e_Blair%20Hanley-p-500.webp 500w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa7147390a63ef6ff733e_Blair%20Hanley-p-800.webp 800w, https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69eaa7147390a63ef6ff733e_Blair%20Hanley.webp 1000w" alt="" className="live-may_speakers_img"/><div className="live-may_speakers_card_img_bg-box"><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e0227ffadec6e686aa67_Glean%20LIVE%20May%20Speaker%20card%20right%20col.svg" loading="lazy" alt="" className="live-may_speakers_card_img_bg"/><div className="live-may_speakers_card_img_bg_right-line"></div></div></div><div className="live-may_speakers_card_divider-line"></div><div className="live-may_speakers_card_meta_wrap"><h3 className="live_speakers_name">Blair Hanley Frank</h3><div className="live_speakers_role">Principal Product Marketing Manager<br/>Arvix</div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/69d4e023c9ca5e8f188575a9_Glean%20LIVE%20May%20Speaker%20card%20bottom%20bg.svg" loading="lazy" alt="" className="live_speakers_card_meta_bg"/></div><div className="live-may_speakers_card_left-line"></div><div className="live-may_speakers_card_right-line"></div><div className="live-may_speakers_card_top-line"></div><div className="live-may_speakers_card_bottom-line"></div></div></div></div><div className="live-may_vertical-line"></div></div></div></div><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/6982021ce15134b85de15844_Live%20speakers%20circle%20bg.svg" loading="lazy" alt="Live speakers circle bg" className="live_speakers_bg-circle is-left"/><img src="https://cdn.prod.website-files.com/6127a84dfe068e153ef20572/6982021ce15134b85de15844_Live%20speakers%20circle%20bg.svg" loading="lazy" alt="Live speakers circle bg" className="live_speakers_bg-circle is-right"/></section></main>
  );
}
