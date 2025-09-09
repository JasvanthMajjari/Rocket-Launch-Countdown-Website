# 🚀 Rocket Launch Countdown Website

This is a simple, visually engaging "Coming Soon" or "Under Maintenance" webpage featuring a rocket animation and a countdown timer to a specified launch date.

---

## 🧰 Technologies Used

- HTML5
- CSS3
- JavaScript
- [Bootstrap Icons](https://icons.getbootstrap.com/) (via NPM)

---

## 📦 Installation

1. **Clone the repository:**

`cmd
    git clone https://github.com/your-username/rocket-launch.git
    cd rocket-launch

2. Install Dependencies :
    npm install
    This installs bootstrap-icons as listed in package.json.

🛠️ Development

    Make changes to the files under the src/ folder for CSS and JS, and the main index.html for the layout.
    Countdown target date is set in src/script.js:

    var countDownDate = new Date("Oct 25, 2025 00:00:00").getTime();

    Update it to match your desired launch date.

🌐 File Structure

      rocket-launch/
      │
      ├── public/
      │   └── images/
      │       ├── background.png
      │       ├── rocket.png
      │       ├── logo.png
      │       └── favicon.ico
      │
      ├── src/
      │   ├── style.css
      │   └── script.js
      │
      ├── node_modules/
      │
      ├── index.html
      ├── package.json
      ├── .gitignore
      └── README.md

📄 License

This project is licensed under the MIT License.

