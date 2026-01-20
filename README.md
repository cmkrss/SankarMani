# Advocate Professional Website - R. Sankaramanikandan

## Overview
This is a professional website for Advocate R. Sankaramanikandan of Jadayu Chamber, built using pure HTML, CSS, and JavaScript. The website features appointment scheduling, service requests, contact information, and administrative schedule viewing.

## Features
- **Home Page**: Welcome page with services overview and Saturday free consultation banner
- **Schedule Meeting**: Book one-on-one appointments with date and time selection
- **Request Services**: Submit requests for tax payment assistance and document correction
- **Contact Us**: Display contact information for Advocate R. Sankaramanikandan
- **Admin Schedule View**: Password-protected page to view all upcoming appointments with contact details

## Setup Instructions

### 1. Add Logos
You need to add the following logos to the `images/logos/` folder:

#### Kerala Government Logo
- **File**: `images/logos/kerala-govt-logo.png`
- **Source**: Download from [Kerala Government official website](https://kerala.gov.in)
- **Recommended size**: 60-80px height, maintain aspect ratio
- **Format**: PNG with transparent background preferred

#### Advocate Logo
- **File**: `images/logos/advocate-logo.png`
- **Source**: Download from Bar Council of India or Kerala Bar Council official website
- **Recommended size**: 60-80px height, maintain aspect ratio
- **Format**: PNG with transparent background preferred

**To add logos:**
1. Download the logos from official sources
2. Resize them to recommended dimensions if needed
3. Save them in the `images/logos/` folder with the exact filenames above
4. The website will automatically display them in the header

### 2. Update Contact Information
Edit `contact.html` and update the phone number:
- Find the line: `<a href="tel:+91XXXXXXXXXX">`
- Replace `+91XXXXXXXXXX` with the actual phone number
- Update the display text as well

### 3. Admin Password
The default admin password is `admin123`. To change it:
1. Open `js/admin.js`
2. Find the line: `const ADMIN_PASSWORD = 'admin123';`
3. Change it to your desired password

### 4. Working Hours
To modify working hours:
1. Open `js/appointments.js`
2. Find the `WORKING_HOURS` object:
   ```javascript
   const WORKING_HOURS = {
       start: 9,      // 9 AM
       end: 18,       // 6 PM
       slotDuration: 30  // 30 minutes
   };
   ```
3. Adjust as needed

## File Structure
```
/
├── index.html              # Home page
├── schedule.html           # Schedule appointment page
├── services.html           # Request services page
├── contact.html            # Contact page
├── admin.html              # Admin schedule view
├── css/
│   ├── style.css          # Main stylesheet
│   └── responsive.css     # Mobile responsive styles
├── js/
│   ├── main.js            # Main JavaScript functionality
│   ├── appointments.js    # Appointment booking logic
│   ├── services.js        # Service request handling
│   └── admin.js           # Admin authentication and schedule display
└── images/
    └── logos/
        ├── kerala-govt-logo.png
        └── advocate-logo.png
```

## How to Use

### For Visitors
1. **Schedule a Meeting**: Click "Schedule Meeting", fill out the form, select date and time
2. **Request Services**: Click "Request Services", select service type and fill details
3. **Contact**: Visit "Contact Us" page for direct contact information

### For Admin (Owner)
1. Go to "Schedule" page (or `admin.html`)
2. Enter password (default: `admin123`)
3. View all upcoming appointments
4. Click on any appointment to see full details including contact number
5. Use filter to view appointments within a date range

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires localStorage support
- Mobile responsive (works on all screen sizes)

## Data Storage
All appointments and service requests are stored in the browser's localStorage. This means:
- Data persists even after browser is closed
- Data is specific to each browser/device
- To clear data: Clear browser localStorage

**Note**: For production use, consider implementing a backend database for data persistence across devices and browsers.

## Mobile Responsive
The website is fully responsive and works on:
- Mobile phones (320px and above)
- Tablets (768px and above)
- Desktops (1024px and above)
- Large screens (1440px and above)

## Features in Detail

### Appointment Scheduling
- Working hours: Monday-Friday, 9 AM - 6 PM
- 30-minute time slots
- Saturday 5 PM: Free consultation slot
- No Sunday appointments
- Real-time availability checking
- Prevents double booking

### Service Requests
- Tax Payment Assistance
- Document Correction
- Form submission with contact details

### Admin Access
- Password-protected
- View all appointments
- Filter by date range
- Click to expand appointment details
- See contact numbers and reasons

## Customization
You can customize:
- Colors in `css/style.css` (CSS variables)
- Working hours in `js/appointments.js`
- Admin password in `js/admin.js`
- Contact information in `contact.html`
- Service types in `services.html`

## License
© 2024 Jadayu Chamber. All rights reserved.

## Support
For any issues or questions, please contact Advocate R. Sankaramanikandan at Jadayu Chamber.
