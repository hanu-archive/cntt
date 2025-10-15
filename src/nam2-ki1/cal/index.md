# Toán cao cấp

[Đại số tuyến tính](https://www.aerostudents.com/courses/linear-algebra/linear-algebra.php)

## 🎯 Mục tiêu tổng quát của tuần

> Nắm chắc 4 chủ đề cốt lõi:
>
> 1️⃣ Hệ phương trình tuyến tính
>
> 2️⃣ Ma trận & ma trận nghịch đảo
>
> 3️⃣ Định thức
>
> 4️⃣ Không gian vectơ (bao gồm span, basis, dimension, subspaces)

---

## 🗓️ Kế hoạch tự học 7 ngày (2h/ngày)

### **📘 Ngày 1 – Linear Equations & Row Reduction**

**Mục tiêu:** Hiểu và thực hành thuần thục phép biến đổi ma trận, hệ phương trình tuyến tính.
**Tập trung:**

* Sách: *Ch.1 – Sections 1.1 → 1.3*
* Kiến thức:

  * Gaussian & Gauss–Jordan elimination
  * Pivot, leading variable, free variable
  * Consistent / inconsistent system
* **Làm bài tập:** Lay 6th ed. → Section 1.2: các bài có kích thước 3×3 hoặc 3 phương trình 3 ẩn.
* **Mẹo ôn thi:** Tự luyện thao tác row reduction bằng tay ít nhất 3 bài/ngày (dù sai cũng phải hoàn thiện).

---

### **📘 Ngày 2 – Matrix Algebra & Inverse Matrix**

**Mục tiêu:** Nắm khái niệm ma trận và phép toán ma trận.
**Tập trung:**

* Sách: *Ch.2 – Sections 2.1 → 2.3*
* Kiến thức:

  * Matrix addition, multiplication, transpose
  * Identity matrix
  * Inverse matrix (điều kiện tồn tại, cách tính bằng row reduction)
* **Làm bài tập:** Section 2.2 + 2.3: Tính inverse, kiểm tra ( A^{-1}A = I ).
* **Gợi ý:** Luyện thuộc quy tắc nghịch đảo 2×2, 3×3 và cách mở rộng bằng augmented matrix.

---

### **📘 Ngày 3 – Matrix Equations & Applications**

**Mục tiêu:** Ôn lại quan hệ giữa hệ tuyến tính và phương trình ma trận.
**Tập trung:**

* Sách: *Section 2.5 + 2.6*
* Kiến thức:

  * ( Ax = b ) và ý nghĩa hình học
  * Ma trận nghịch đảo trong giải hệ
  * Các dạng bài kiểm tra: có nghiệm duy nhất, vô số nghiệm, vô nghiệm.
* **Bài tập:** Giải ( Ax=b ) bằng hai cách: (a) Row Reduction, (b) Dùng ( A^{-1}b ) (nếu tồn tại).
* **Video gợi ý:** [3Blue1Brown – Essence of Linear Algebra, Chapter 2–3]

---

### **📘 Ngày 4 – Determinants**

**Mục tiêu:** Hiểu cách tính và ứng dụng định thức.
**Tập trung:**

* Sách: *Ch.3 – Sections 3.1 → 3.3*
* Kiến thức:

  * Laplace expansion
  * Tính chất của determinant (hàng đổi chỗ, nhân hằng số, dòng trùng, etc.)
  * Ứng dụng: kiểm tra ma trận khả nghịch.
* **Làm bài tập:** Section 3.2, chọn bài 3×3, 4×4.
* **Mẹo thi:** Rất nhiều đề thi hỏi “det(A)=0 ⇒ …?” hoặc “det(AB)=det(A)det(B)”. Học thuộc bảng tính chất.

---

### **📘 Ngày 5 – Vector Spaces & Subspaces**

**Mục tiêu:** Hiểu bản chất không gian vectơ.
**Tập trung:**

* Sách: *Ch.4 – Sections 4.1 → 4.3*
* Kiến thức:

  * Định nghĩa vector space
  * Subspace, column space, null space
  * Linear combination, span
* **Bài tập:** Section 4.2: xác định một tập con có phải là subspace hay không.
* **Mẹo:** Học thuộc 3 điều kiện subspace: (0 vector ∈ S, đóng cộng, đóng nhân).

---

### **📘 Ngày 6 – Basis, Dimension & Rank**

**Mục tiêu:** Tổng hợp khái niệm cốt lõi cho phần Vector Space.
**Tập trung:**

* Sách: *Ch.4 – Sections 4.4 → 4.6*
* Kiến thức:

  * Linear independence
  * Basis và Dimension
  * Rank, Nullity, Rank-Nullity Theorem
* **Bài tập:** Tìm basis cho column space hoặc null space.
* **Mẹo thi:** Ghi nhớ cách tìm basis bằng row reduction – cực kỳ thường gặp trong đề cuối kỳ.

---

### **📘 Ngày 7 – Tổng hợp & Giả lập đề thi**

**Mục tiêu:** Tập trung luyện đề và nhận diện dạng bài.
**Tập trung:**

* Làm lại các **bài kiểm tra cuối chương (Chapter Review Exercises)** trong Ch.1 → Ch.4.
* Tự tạo **1 đề mô phỏng** (5 bài):

  1. Giải hệ phương trình tuyến tính
  2. Tính inverse
  3. Tính determinant
  4. Xác định subspace
  5. Tìm basis, rank
* Ghi chú lại **những lỗi sai / dạng dễ nhầm** (ví dụ: nhầm pivot với free variable, quên kiểm tra det=0,...)

---

## 🧩 Phần bổ trợ (tuỳ chọn)

* 🎥 **Video:**

  * [3Blue1Brown – Essence of Linear Algebra (1–6)] → trực quan hóa cực tốt.
  * [Khan Academy – Linear Algebra Full Course] → luyện kỹ năng tính toán.
* 📘 **Flashcard công thức nhanh (tự viết hoặc Anki):**

  * Cách tính inverse, determinant, rank, nullity.
* 🧠 **Mẹo ôn thi:**

  * Mỗi công thức phải gắn với “ý nghĩa hình học” hoặc “ứng dụng giải bài”.
  * Với bài ma trận, **đừng nhẩm – hãy viết từng bước row reduction rõ ràng**.

---

Nếu bạn muốn, mình có thể giúp bạn **tạo luôn bảng tóm tắt 1 trang (cheat sheet)** gồm:

* Công thức nhanh
* Quy tắc row reduction
* Cách kiểm tra linear independence / subspace / rank
  để bạn ôn trước ngày thi.

👉 Bạn có muốn mình làm giúp phần “1 trang tóm tắt công thức + dạng bài ôn thi” này không?
