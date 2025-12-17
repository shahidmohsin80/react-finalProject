# GreenLeaf Nursery - React Houseplant Store

A simple and interactive **React + Redux** application for a houseplant store. Users can browse plants, add them to a shopping cart, and manage cart items efficiently. This project demonstrates React components, routing, state management with Redux, and modern frontend best practices.

---

## **Table of Contents**

- [Project Overview](#project-overview)  
- [Features](#features)  
- [Technologies](#technologies)  
- [Installation](#installation)  
- [Usage](#usage)  
- [Folder Structure](#folder-structure)  
- [Screenshots](#screenshots)  
- [Future Improvements](#future-improvements)  

---

## **Project Overview**

GreenLeaf Nursery allows users to:  

- Explore a catalog of houseplants grouped into categories.  
- Add plants to a shopping cart with real-time updates.  
- Increase, decrease, or remove items from the cart.  
- Navigate seamlessly between Landing, Products, and Cart pages.  
- Experience a responsive, modular React interface with Redux state management.  

---

## **Features**

### Landing Page
- Background image with the company name and description.  
- "Get Started" button linking to the Products page.  

### Products Page
- Displays six unique plants grouped into **three categories**.  
- Each plant shows a thumbnail, name, price, and an "Add to Cart" button.  
- Adding a plant updates the cart count and disables the button.  

### Header
- Visible on both Products and Cart pages.  
- Shows **cart icon with total items**.  
- Provides navigation links to other pages.  

### Shopping Cart Page
- Displays total number of plants and total cost.  
- Each cart item shows thumbnail, name, unit price, and quantity controls.  
- Supports **increase, decrease, and delete** actions for each plant.  
- Checkout button displays a "Coming Soon" message.  
- Continue Shopping button links back to the Products page.  

---

## **Technologies**

- **React** - Frontend library for UI components  
- **Redux Toolkit** - State management  
- **React Router** - Client-side routing  
- **CSS** - Styling components  
- **JavaScript (ES6+)** - Core logic  

---

## **Installation**

1. Clone the repository:
```bash
git clone https://github.com/shahidmohsin80/plant-shop.git
