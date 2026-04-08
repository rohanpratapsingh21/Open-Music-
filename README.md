# 🎵 OpenWhyd Music Discovery App

A responsive and interactive **music discovery web application** built using **HTML, CSS, and JavaScript**.

The app fetches real-time music data from the **OpenWhyd Public API** and displays tracks dynamically.

---

## 🚀 Features
- 🔍 Search tracks by name
- ↕️ Sort tracks A-Z / Z-A
- ❤️ Save favorites using LocalStorage
- 🌙 Dark / Light mode toggle
- ⚡ Debounced search input
- 📱 Fully responsive UI
- 🎵 Dynamic track cards
- 🔄 Real-time API integration using JSONP callback

---

## 🛠️ Tech Stack
- HTML5
- CSS3
- JavaScript (ES6)
- OpenWhyd Public API
- LocalStorage
- GitHub Pages

---

## 🌐 API Used
OpenWhyd Public API  
Endpoint used:
```javascript
https://openwhyd.org/adrien?format=json&limit=20&callback=handleTracks
```

---

## 📂 Project Structure
```text
Open-Music-/
│── index.html
│── style.css
│── script.js
│── README.md
```

---

## 🌍 Deployment
This project is deployed using **GitHub Pages**.

Live URL:
```text
https://rohanpratapsingh21.github.io/Open-Music-/
```

---

## 🎯 Concepts Used
- API Integration
- JSONP Callback
- Array HOFs (`map`, `filter`, `sort`)
- Debouncing
- LocalStorage
- Responsive Design