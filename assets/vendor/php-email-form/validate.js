/**
* Contact Form Submission Handler
* Sends emails directly to mounishreddy64@gmail.com via FormSubmit AJAX service.
*/
(function () {
  "use strict";

  let forms = document.querySelectorAll('.php-email-form');

  forms.forEach(function(e) {
    e.addEventListener('submit', function(event) {
      event.preventDefault();

      let thisForm = this;
      let targetUrl = 'https://formsubmit.co/ajax/mounishreddy64@gmail.com';

      let loadingEl = thisForm.querySelector('.loading');
      let errorEl = thisForm.querySelector('.error-message');
      let sentEl = thisForm.querySelector('.sent-message');

      if (loadingEl) loadingEl.classList.add('d-block');
      if (errorEl) errorEl.classList.remove('d-block');
      if (sentEl) sentEl.classList.remove('d-block');

      let formData = new FormData(thisForm);

      // Include subject & _template formatting for FormSubmit
      if (!formData.has('_subject')) {
        let subj = formData.get('subject') || 'New Contact Form Submission for Settipalli Mounish Reddy';
        formData.append('_subject', subj);
      }

      fetch(targetUrl, {
        method: 'POST',
        headers: { 
          'Accept': 'application/json'
        },
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        if (loadingEl) loadingEl.classList.remove('d-block');
        if (sentEl) sentEl.classList.add('d-block');
        thisForm.reset();
      })
      .catch((error) => {
        if (loadingEl) loadingEl.classList.remove('d-block');
        // If network or CORS issue, trigger mailto link so message connects directly
        let name = formData.get('name') || '';
        let email = formData.get('email') || '';
        let subject = formData.get('subject') || 'Portfolio Inquiry';
        let message = formData.get('message') || '';
        let mailtoUrl = `mailto:mounishreddy64@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message)}`;
        window.location.href = mailtoUrl;

        if (sentEl) {
          sentEl.innerHTML = "Opening email application to send your message directly to mounishreddy64@gmail.com...";
          sentEl.classList.add('d-block');
        }
        thisForm.reset();
      });
    });
  });

})();

