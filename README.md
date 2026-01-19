# 🧩 Redux Reducer – Multiple Initial State Handling

---

## 📌 Overview
This project demonstrates a **single Redux reducer** that safely handles  
**multiple initial state formats** and updates values **without mutating state**  
or causing runtime errors.

---

## 🎯 Objective
- Handle different Redux initial state shapes in **one reducer**
- Update **only existing values**
- Prevent **state mutation**
- Ensure the reducer **never crashes**

---

## 🔢 Supported Initial State Scenarios

### Case 1
[10]

### Case 2
[{ count: 0 }]

### Case 3
[{ count: 0 }, { count2: 0 }]

### Case 4
[{ count: 0, count2: 0 }]

---

## 🔧 Actions Supported
- **INCREMENT_COUNT**
- **DECREMENT_COUNT**
- **INCREMENT_COUNT2**
- **DECREMENT_COUNT2**
- **RESET**

---

## ✅ Rules Followed
- State is **never mutated**
- A **new state** is always returned
- **Safe checks** are used
- All **4 cases** are handled correctly
- Code runs **without errors**

