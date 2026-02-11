# Meal Planner & Grocery List – Specification (SDD)

## 1. Mục tiêu

Xây dựng ứng dụng **quản lý công thức nấu ăn (Recipe)**, cho phép người dùng:

* Lưu công thức với nguyên liệu & định lượng
* Lập **Weekly Meal Plan**
* Tự động sinh **Grocery List** (gộp nguyên liệu)
* Tìm kiếm theo **nguyên liệu** và **diet tags**

---

## 2. Phạm vi (Scope)

### In-scope

* CRUD Recipe
* Ingredient + quantity
* Diet tags (vegan, keto, low-carb…)
* Weekly Meal Plan (7 ngày)
* Sinh Grocery List từ Meal Plan
* Tìm kiếm & lọc Recipe

### Out-of-scope

* User authentication nâng cao
* Nutrition calories chi tiết
* Mobile app
* Chia sẻ recipe công khai

---

## 3. Thuật ngữ

* **Recipe**: Công thức nấu ăn
* **Ingredient**: Nguyên liệu
* **Meal Plan**: Kế hoạch ăn theo tuần
* **Grocery List**: Danh sách mua sắm được gộp

---

## 4. Functional Requirements

### FR-01: Quản lý Recipe

* Tạo / sửa / xóa Recipe
* Recipe gồm:

  * name
  * ingredients[] { name, quantity, unit }
  * instructions (text)
  * dietTags[]

### FR-02: Tìm kiếm & Lọc Recipe

* Tìm theo tên recipe
* Lọc theo ingredient
* Lọc theo diet tag

### FR-03: Weekly Meal Plan

* Tạo Meal Plan cho 1 tuần (Mon–Sun)
* Mỗi ngày có thể gán 1 hoặc nhiều Recipe

### FR-04: Sinh Grocery List

* Từ Weekly Meal Plan
* Gộp các ingredient trùng nhau
* Cộng dồn quantity theo cùng unit

---

## 5. Non-Functional Requirements (NFRs)

### NFR-01: Performance

* Search recipe < **500ms p95** với 1,000 recipes
* Generate Grocery List < **1s**

### NFR-02: Data Integrity

* Không mất dữ liệu khi reload
* Meal Plan chỉ tham chiếu Recipe tồn tại

### NFR-03: Maintainability

* Logic gộp Grocery List nằm trong service riêng
* Có test cho logic gộp nguyên liệu

---

## 6. Given – When – Then (Behavior Scenarios)

### Scenario 1: Tạo Recipe

**Given** người dùng nhập recipe mới
**When** lưu recipe
**Then** recipe được lưu và xuất hiện trong danh sách

---

### Scenario 2: Tìm Recipe theo Ingredient

**Given** tồn tại recipe có ingredient "Chicken"
**When** search theo "Chicken"
**Then** recipe đó được trả về

---

### Scenario 3: Tạo Weekly Meal Plan

**Given** có các recipe A và B
**When** gán recipe A cho Monday, recipe B cho Tuesday
**Then** meal plan được lưu cho tuần đó

---

### Scenario 4: Sinh Grocery List

**Given** meal plan gồm:

* Recipe A: 200g Chicken
* Recipe B: 300g Chicken
  **When** sinh grocery list
  **Then** grocery list có Chicken 500g

---

## 7. Edge Cases

* Ingredient trùng tên nhưng khác unit (g vs kg)
* Recipe bị xóa khi đang dùng trong Meal Plan
* Meal Plan rỗng

---

## 8. Data Model

### recipes

* id (uuid)
* name
* instructions
* dietTags[]
* createdAt

### ingredients

* id (uuid)
* recipeId (FK)
* name
* quantity
* unit

### meal_plans

* id (uuid)
* weekStartDate

### meal_plan_items

* mealPlanId (FK)
* dayOfWeek
* recipeId (FK)

---

## 9. API Contracts (Draft)

### POST /recipes

Create recipe

### GET /recipes

Query:

* search
* ingredient
* dietTag

### POST /meal-plans

Create weekly plan

### GET /meal-plans/:id/grocery-list

Generate grocery list

---

## 10. Test Strategy

### Unit Tests

* Ingredient merge logic
* Recipe validation

### Integration Tests

* Recipe → Meal Plan → Grocery List flow

---

## 11. Success Criteria

* Tất cả Given–When–Then có thể viết test
* Không có feature ngoài Spec
* Repo được gen hoàn toàn từ Spec bằng Agent Mode
