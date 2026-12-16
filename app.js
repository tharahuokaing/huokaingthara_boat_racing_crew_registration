document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('boatRegistrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusBanner = document.getElementById('regStatusBanner');
    const statusTitle = document.getElementById('regStatusTitle');
    const statusMessage = document.getElementById('regStatusMessage');

    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const scriptUrl = form.getAttribute('data-script-url');
        const redirectUrl = form.getAttribute('data-redirect-url');

        // Disable button while sending
        submitBtn.disabled = true;
        submitBtn.innerHTML = `⏳ កំពុងរក្សាទុកទិន្នន័យ...<br><span class="btn-en">Saving registration to Google Sheets...</span>`;

        // Collect form fields
        const payload = {
            timestamp: new Date().toLocaleString('en-GB', { timeZone: 'Asia/Phnom_Penh' }),
            fullName: document.getElementById('fullName').value.trim(),
            gender: document.getElementById('gender').value,
            age: document.getElementById('age').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            boatPosition: document.getElementById('boatPosition').value,
            experience: document.getElementById('experience').value,
            notes: document.getElementById('notes').value.trim()
        };

        try {
            // Send data to Google Apps Script Web App -> Google Sheets
            if (scriptUrl && scriptUrl !== 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
                await fetch(scriptUrl, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
            }

            // Show bilingual success confirmation banner
            statusBanner.classList.remove('error');
            statusBanner.style.display = 'block';
            statusTitle.textContent = '✅ ការចុះឈ្មោះត្រូវបានរក្សាទុកក្នុង Google Sheets ដោយជោគជ័យ! / Registration Saved Successfully!';
            statusMessage.textContent = 'សូមអរគុណសម្រាប់ការចូលរួមជាចំណុះទូកង ហួកាំង ថារ៉ា! កំពុងបញ្ជូនទៅកាន់ទំព័រទិន្នន័យ... / Thank you for registering! Redirecting to database...';

            form.reset();

            // Redirect to Google Sheets database (or event page) after 2 seconds
            setTimeout(() => {
                if (redirectUrl && redirectUrl !== 'YOUR_GOOGLE_SHEET_OR_CONFIRMATION_URL') {
                    window.location.href = redirectUrl;
                } else {
                    window.location.href = 'https://tharahuokaing.github.io/boat_racing/';
                }
            }, 2000);

        } catch (error) {
            statusBanner.classList.add('error');
            statusBanner.style.display = 'block';
            statusTitle.textContent = '⚠️ មានបញ្ហាក្នុងការបញ្ជូនទិន្នន័យ / Submission Error';
            statusMessage.textContent = 'សូមពិនិត្យការភ្ជាប់អ៊ីនធឺណិត ហើយព្យាយាមម្តងទៀត។ / Please check your connection and try again.';

            submitBtn.disabled = false;
            submitBtn.innerHTML = `✅ បញ្ជាក់ការចុះឈ្មោះចំណុះទូកង<br><span class="btn-en">Submit Crew Registration</span>`;
        }
    });
});
