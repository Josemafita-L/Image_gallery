# 📸 Image Gallery with Filter & Search

A responsive and interactive Image Gallery built using **HTML5, CSS3, and Vanilla JavaScript**.  
This project allows users to browse images, filter them by category, search by image title, and preview images in a modal view — all without page reload.

---

## 🚀 Live Demo
👉 https://Josemafita-L.github.io/image_gallery/

---

## 🛠 Tech Stack
- **HTML5** – Structure & layout
- **CSS3 (Grid + Flexbox)** – Styling, responsiveness & animations
- **JavaScript (Vanilla JS)** – Dynamic rendering, filtering, searching & modal logic

---

## ✨ Features
- 📷 Dynamic image gallery (loaded from JavaScript object array)
- 🔍 Search images by title (case-insensitive)
- 🗂 Filter images by category
- 🔄 Combined filter + search functionality
- 🖼 Modal image preview on click
- 🎨 Smooth hover and load animations
- 📱 Fully responsive (Desktop / Tablet / Mobile)
- 🚫 Empty state handling (No images found)
- ♻ Reset all filters option
- ⚡ Fast performance (no page reloads)

---

## 🧩 Project Structure
image-gallery/
│
├── index.html
├── style.css
├── script.js
├── images/
│ ├── mountain.png
│ ├── forestpath.png
│ ├── beach_sunset.png
│ ├── city_skyline.png
│ ├── pizza.png
│ └── ...
└── README.md

---
## 📊 Image Data Structure
Images are stored as JavaScript objects inside an array:
{
  id: 1,
  title: "Mountain View",
  category: "nature",
  imageUrl: "images/mountain.png"
}

---

🔎 How Filter Works

–—Category buttons are assigned data-category values

–—Clicking a button filters images based on the selected category

–—Filtering is done using JavaScript .filter() method

–—The gallery updates instantly without page reload

🔍 How Search Works

–—User enters text in the search bar

–—Image titles are matched using includes()

–—Search is case-insensitive

–—Search works together with category filter

🖼 Modal Image Preview

Clicking on an image opens a modal popup

📱 Responsive Design
>>Device	Layout
>>Desktop	4 columns
>>Tablet	2–3 columns
>>Mobile	1 column

Implemented using CSS Grid & Media Queries.

🚫 Empty State Handling

→If no images match the filter/search:

→Displays a friendly “No images found” message

→Provides a Reset Filters button

🎯 Learning Outcomes

•DOM manipulation using Vanilla JavaScript

•Dynamic UI updates without page reload

•Combining multiple filters logically

•Responsive layouts using CSS Grid

•Clean UI/UX design with animations

👨‍💻 Author

Josemafita L
Built as a Frontend Development mini project using pure web technologies.

📜 License

This project is open-source and free to use for learning and educational purposes.




