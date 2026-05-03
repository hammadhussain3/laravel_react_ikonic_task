# 📄 BUG REPORT

---

## 🔧 Backend (Laravel)

---

### Bug #1: Inconsistent API response structure in Cart endpoints

**Category:** API Design  
**Severity:** Medium  
**File(s):** CartController.php  

**Description:**  
Cart API responses were inconsistent. Some responses returned `items` and `total` at the top level, while others nested them under `data`, causing frontend confusion and integration issues.

**Steps to Reproduce:**
1. Call `GET /api/cart`
2. Observe inconsistent response structure

**Fix:**  
Standardized all responses to:

{
  "data": {
    "id": 1,
    "items": [...],
    "total": 123.45
  }
}

---

### Bug #2: Cart data not scoped to authenticated user

**Category:** Backend / Security  
**Severity:** Critical  
**File(s):** CartController.php  

**Description:**  
Cart retrieval did not filter by `user_id`, allowing users to access other users' carts.

**Steps to Reproduce:**
1. Login as User A
2. Access cart of another user
3. Observe unauthorized access

**Fix:**  
Added user scoping:
where('user_id', $request->user()->id)

---

### Bug #3: Unauthorized cart item access

**Category:** Backend / Security  
**Severity:** Critical  
**File(s):** CartController.php  

**Description:**  
Users could update or delete cart items belonging to other users.

**Steps to Reproduce:**
1. Login as User A
2. Try updating/removing User B cart item
3. Observe unauthorized modification

**Fix:**  
Scoped cart items using relationship with authenticated user.

---

### Bug #4: Cart allows quantity exceeding product stock

**Category:** Backend  
**Severity:** High  
**File(s):** CartController.php  

**Description:**  
Cart allowed adding/updating quantities beyond available stock.

**Steps to Reproduce:**
1. Add product with limited stock
2. Set quantity greater than stock
3. Observe invalid cart state

**Fix:**  
Added stock validation in `addItem` and `updateItem`.

---

### Bug #5: removeItem method missing Request dependency

**Category:** Backend  
**Severity:** Critical  
**File(s):** CartController.php  

**Description:**  
`removeItem` used `$request` without injecting it, causing runtime error.

**Steps to Reproduce:**
1. Call remove item API
2. Observe server error

**Fix:**  
public function removeItem(Request $request, $itemId)

---

### Bug #6: Payment failure returns HTTP 200 status

**Category:** API Design  
**Severity:** Medium  
**File(s):** CheckoutController.php  

**Description:**  
Payment failure responses incorrectly returned HTTP 200.

**Steps to Reproduce:**
1. Trigger failed payment
2. Observe HTTP 200 response

**Fix:**  
Return proper status code (400/422)

---

### Bug #7: Payment API allows access to other users' orders

**Category:** Backend / Security  
**Severity:** Critical  
**File(s):** CheckoutController.php  

**Description:**  
Payment endpoint did not verify order ownership.

**Steps to Reproduce:**
1. Login as User A
2. Try paying User B order
3. Observe unauthorized access

**Fix:**  
Scoped query by authenticated user

---

### Bug #8: Checkout process not wrapped in database transaction

**Category:** Backend  
**Severity:** Critical  
**File(s):** CheckoutController.php  

**Description:**  
Order creation and cart updates were not atomic.

**Steps to Reproduce:**
1. Trigger checkout
2. Force failure mid-process
3. Observe partial data saved

**Fix:**  
Wrapped logic in DB::transaction()

---

### Bug #9: Checkout endpoint missing input validation

**Category:** Backend  
**Severity:** High  
**File(s):** CheckoutController.php  

**Description:**  
Missing validation for required fields.

**Steps to Reproduce:**
1. Call checkout without required fields
2. Observe request succeeds

**Fix:**  
Added validation rules

---

### Bug #10: Orders accessible without ownership validation

**Category:** Backend / Security  
**Severity:** Critical  
**File(s):** OrderController.php  

**Description:**  
Orders were fetched by ID only.

**Steps to Reproduce:**
1. Login as User A
2. Access another user's order
3. Observe data leakage

**Fix:**  
Scoped queries by user_id

---

### Bug #11: Payment process not using database transaction

**Category:** Backend  
**Severity:** Critical  
**File(s):** CheckoutController.php  

**Description:**  
Stock deduction and order update were not atomic.

**Steps to Reproduce:**
1. Trigger payment
2. Simulate failure
3. Observe inconsistent state

**Fix:**  
Wrapped in DB::transaction()

---

### Bug #12: Duplicate payment allowed for same order

**Category:** Backend  
**Severity:** High  
**File(s):** CheckoutController.php  

**Description:**  
Multiple payments allowed for same order.

**Steps to Reproduce:**
1. Trigger payment twice
2. Observe duplicate success

**Fix:**  
Added status check

---

### Bug #13: Missing stock validation during payment

**Category:** Backend  
**Severity:** Critical  
**File(s):** CheckoutController.php  

**Description:**  
Stock not validated before deduction.

**Steps to Reproduce:**
1. Reduce stock manually
2. Trigger payment
3. Observe negative stock

**Fix:**  
Added stock check

---

### Bug #14: CSRF token mismatch due to incorrect Sanctum configuration

**Category:** Backend / Authentication  
**Severity:** Critical  
**File(s):** bootstrap/app.php  

**Steps to Reproduce:**
1. Call login from React
2. Observe 419 error

**Fix:**  
Removed statefulApi()

---

### Bug #15: Race condition in payment processing

**Category:** Backend / Concurrency  
**Severity:** Critical  
**File(s):** CheckoutController.php  

**Steps to Reproduce:**
1. Trigger payment multiple times
2. Observe duplicate processing

**Fix:**  
Used lockForUpdate() inside transaction

---

## ⚛️ Frontend (React)

---

### Bug #16: Missing error handling in AuthContext

**Steps to Reproduce:**
1. Trigger login error
2. Observe no proper handling

**Fix:**  
Added try-catch

---

### Bug #17: Token not synced after login

**Steps to Reproduce:**
1. Login
2. Call protected API
3. Observe unauthorized

**Fix:**  
Set Authorization header

---

### Bug #18: Token not persisted after reload

**Steps to Reproduce:**
1. Refresh page
2. Call API
3. Observe unauthorized

**Fix:**  
Added useEffect

---

### Bug #19: Logout does not clear header

**Steps to Reproduce:**
1. Logout
2. Call API
3. Observe token still sent

**Fix:**  
Removed header

---

### Bug #20: No handling for 401 responses

**Steps to Reproduce:**
1. Expire token
2. Call API
3. Observe repeated failures

**Fix:**  
Added interceptor

---

### Bug #21: Duplicate Authorization logic

**Fix:**  
Centralized in interceptor

---

### Bug #22: Hardcoded API URL

**Fix:**  
Moved to env

---

### Bug #23: CartContext incorrect response handling

**Fix:**  
Used response.data.data

---

### Bug #24: Add to cart premature success

**Fix:**  
Used await

---

### Bug #25: State mutation in cart removal

**Fix:**  
Used immutable update

---

### Bug #26: Orders crash on invalid response

**Fix:**  
Normalized response

---

### Bug #27: Unnecessary re-renders

**Fix:**  
Used useCallback

---

### Bug #28: Full cart re-render

**Fix:**  
Used React.memo

---

### Bug #29: Missing error handling in cart APIs

**Fix:**  
Added try-catch

---

### Bug #30: Cart count not synced

**Fix:**  
Derived from state

---

### Bug #31: Cart not refreshed after login

**Fix:**  
Called fetchCart()

---

## 📊 Summary

- **Total Bugs Found:** 31  
- **Prioritization:**
  - Critical → Security, Transactions, Concurrency
  - High → Data consistency, Auth issues
  - Medium → API + Frontend behavior

- **Additional Improvements:**
    - Implement idempotency for payments
    - Rate limiting should be added on sensitive endpoints (e.g., login, payment)
    - Product listing can be optimized using caching (e.g., Redis)
    - Replace alert-based UI with toast notifications for better UX