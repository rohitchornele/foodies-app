# 🍔 Food Delivery App UI

A modern Food Delivery Mobile App UI built using **React Native + Expo**.

This project demonstrates complete React Navigation architecture including Stack, Tabs, Drawer, Nested Navigation, Authentication Flow and Params Passing.

---

## Features

- Onboarding Screen
- Login & Guest Login
- Bottom Tab Navigation
- Drawer Navigation
- Nested Stack Navigation
- Restaurant Listing
- Search Restaurants
- Restaurant Detail Screen
- Cart Screen
- Orders Screen
- Profile Screen
- Settings Screen
- Help Screen
- Custom Drawer Content
- Header Cart Button
- Smooth Screen Animations

---

## Navigation Structure

```txt
Root Navigator
│
├── Auth Stack
│   ├── Onboarding
│   └── Login
│
└── Drawer Navigator
    └── Bottom Tabs
        ├── Home Stack
        │   ├── Home
        │   ├── Detail
        │   └── Cart
        │
        ├── Search
        ├── Orders
        └── Profile

```

## Tech Stack

- React Native
- Expo
- TypeScript
- React Navigation
- Expo Vector Icons

## 📦 Installation
```
npm install
```
## ▶️ Run Project
```
npx expo start
```
## 🔐 Mock Login
Use any username and password where:
```
username === password
```
### Example:
```
Username: admin
Password: admin
```
### Or continue using:
```
Guest Login
```
---
## 📚 React Navigation Concepts Used
- Stack Navigator
- Bottom Tabs
- Drawer Navigator 
- Nested Navigators
- Params Passing
- navigate()
- goBack()
- replace()
- reset()

---

## App Screenshots

### Bottom Navigation Screens

![alt text](assets/home-screen.jpg)  

![alt text](assets/search-screen.jpg)

![alt text](assets/my-orders-screen.jpg)       

 ![alt text](assets/profile-screen.jpg)


### Screens mounted with stack navigation on Home screen

 ![alt text](assets/details-screen.jpg)

![alt text](assets/cart-screen.jpg)       

### Screens mounted with Drawer Navigation 

![alt text](assets/drawer-navigation.jpg)

![alt text](assets/settings-screen.jpg)