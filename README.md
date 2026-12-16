# huokaingthara_boat_racing_wedding
# 🚣 ចុះឈ្មោះចំណុះទូកង ហួកាំង ថារ៉ា | Boat Racing Crew Registration Portal

គេហទំព័រចុះឈ្មោះជាចំណុះទូកង និងបញ្ជាក់ការចូលរួមប្រណាំងអ៊ុំទូក សម្រាប់ពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់ **ហួកាំង ថារ៉ា** និង **ខេន លីដា** ដែលភ្ជាប់ទិន្នន័យដោយផ្ទាល់ទៅកាន់ **Google Sheets**។  
Bilingual (Khmer & English) registration portal for confirming crew membership on **Huokaing Thara Racing Boat** at the upcoming wedding celebration of **Huokaing Thara** and **Khen Lida**, backed by **Google Sheets**.

## ✨ Features & Highlights | មុខងារ និងចំណុចសំខាន់ៗ

* **Top Hero Banner (`boat_racing.jpg`):** Displays the boat racing banner image at the top of the invitation card.
* **Bilingual Invitation & Crew Confirmation (សេចក្តីជូនដំណឹង និងទម្រង់ចុះឈ្មោះពីរភាសា):** Full Khmer and English invitation copy reminding guests and rowers to join the boat race and confirm their role on the **Huokaing Thara Racing Boat**.
* **Detailed Race Event Link (`ព្រឹត្តិការណ៍ប្រកួតលម្អិត`):** Direct button linking to [https://tharahuokaing.github.io/boat_racing/](https://tharahuokaing.github.io/boat_racing/) for full race schedules, boats, and logistics.
* **Google Sheets Registration & Redirect (`app.js` + `Code.gs`):** Submits rower registration details (name, gender, age, phone/Telegram, boat role, experience, jersey size/notes) via Google Apps Script Web App, shows a confirmation status banner, and redirects to your target database/event URL.
* **Responsive Burgundy & Gold Styling (`style.css`):** Styled with Khmer (`Moul`, `Hanuman`, `Noto Serif Khmer`) and English (`Playfair Display`, `Poppins`) typography and mobile-friendly layouts.

## 📁 Project Structure | រចនាសម្ព័ន្ធគម្រោង

├── index.html          # Main registration page (Khmer & English)
├── style.css           # Shared styling, variables, form layout & responsive rules
├── app.js              # Form validation, Google Sheets POST request & redirect handler
├── Code.gs             # Google Apps Script backend code for appending rows to Google Sheets
├── boat_racing.jpg     # Top hero banner image for the boat racing registration page
├── footer.png          # Traditional decorative header/footer ornament & favicon
└── README.md           # Repository documentation
⚙️ Setup Guide | របៀបតំឡើង និងភ្ជាប់ Google Sheets
Create & Connect Google Apps Script:

Open your target Google Sheet and go to Extensions → Apps Script.

Paste the doPost(e) script from Code.gs, save, and click Deploy → New deployment → Web app.

Set Execute as: Me and Who has access: Anyone, then copy the generated Web App URL.

Configure index.html:

Replace YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL in data-script-url on #boatRegistrationForm with your Web App URL.

Replace YOUR_GOOGLE_SHEET_OR_CONFIRMATION_URL in data-redirect-url with your Google Sheet URL or redirect destination.

Publish on GitHub Pages:

Upload index.html, style.css, app.js, boat_racing.jpg, and footer.png to your GitHub repository.

Go to Settings → Pages, select your branch and root folder, and save.

🙏 Respect & Copyright | ក្តីគោរព និងរក្សាសិទ្ធិ
ដោយក្តីគោរព និងរាប់អានពី កូនកំលោះ ហួកាំង ថារ៉ា និង កូនក្រមុំ ខេន លីដា

With highest respect and warm regards from Groom Huokaing Thara & Bride Khen Lida

© ២០២៦ ទូកង ហួកាំង ថារ៉ា | © 2026 Huokaing Thara Racing Boat
