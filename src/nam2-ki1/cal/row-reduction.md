## 🎯 Mục tiêu của Row Reduction

Từ ma trận (A), ta muốn biến nó thành **RREF** — tức là:

[
\begin{bmatrix}
1 & * & * & | & * \
0 & 1 & * & | & * \
0 & 0 & 1 & | & * \
\end{bmatrix}
]

Các pivot (1) nằm chéo xuống dưới, và dưới (và trên) pivot là 0.

**Nói cách khác:**

> Mục tiêu = biến ma trận về dạng *đơn vị* (identity) ở phần trái, và kết quả ở phần phải (nếu là augmented matrix).

---

## 🧠 Cách tư duy theo tầng (3 cấp)

### **Cấp 1: Nhìn chiến lược – không nhìn con số**

Hãy tưởng tượng ma trận như “một tam giác” bạn cần làm phẳng.
Bước đi luôn có thứ tự:

1️⃣ **Tạo pivot đầu tiên (thường là phần tử góc trái trên)**
2️⃣ **Xoá mọi thứ bên dưới pivot đó về 0**
3️⃣ **Chuyển sang cột kế tiếp → tạo pivot tiếp theo**
4️⃣ **Xoá mọi thứ bên dưới (và trên) pivot**
5️⃣ **Chuẩn hoá pivot = 1**

Chỉ có 3 “nước đi” bạn được phép:

* Đổi hàng
* Nhân hàng với một số ≠ 0
* Cộng bội của hàng này vào hàng khác

Hết.

👉 Vậy nên: **mỗi khi bạn thấy một phần tử ≠ 0 nơi pivot đáng lẽ phải là 1, hãy chia cả hàng cho chính nó.**
**Mỗi khi bạn thấy phần tử ≠ 0 nơi pivot đáng lẽ phải là 0, hãy trừ đi bội thích hợp của hàng pivot.**

---

### **Cấp 2: Nghĩ như “xử lý cột pivot”**

Khi bạn làm, hãy chỉ nhìn **một cột tại một thời điểm.**

Ví dụ ma trận 3×3:

[
\begin{bmatrix}
2 & 1 & -1 \
-3 & -1 & 2 \
-2 & 1 & 2
\end{bmatrix}
]

**Bước 1:** Cột đầu tiên là cột pivot.

* Pivot nên nằm trên cùng → Nếu a₁₁ = 0, đổi hàng với hàng dưới có số ≠ 0.
* Nếu pivot ≠ 1, chia hàng đó cho chính pivot → pivot = 1.
  → ở đây, chia hàng 1 cho 2.

[
\begin{bmatrix}
1 & 1/2 & -1/2 \
-3 & -1 & 2 \
-2 & 1 & 2
\end{bmatrix}
]

**Bước 2:** Xoá các phần tử *dưới pivot* bằng cách cộng bội của hàng pivot.

* Ta muốn biến -3 và -2 thành 0.
* Để xóa -3, ta cộng **3 × (hàng 1)** vào hàng 2.
* Để xóa -2, ta cộng **2 × (hàng 1)** vào hàng 3.

→ Khi bạn “nghĩ ra con số 3 và 2” là vì bạn nhìn:
[
\text{Bạn có } -3 \text{ và pivot là } 1 \Rightarrow \text{bội cần thêm = } 3.
]

[
\text{Bạn có } -2 \text{ và pivot là } 1 \Rightarrow \text{bội cần thêm = } 2.
]

Không có gì bí mật cả — chỉ là *“làm sao để tổng = 0”*.

---

### **Cấp 3: Sau khi tạo 1 cột pivot hoàn chỉnh → chuyển sang cột kế**

Giờ pivot cột 1 đã ổn (trên = 1, dưới = 0).
Chuyển sang **cột 2**, làm tương tự:

* Đặt pivot tại hàng 2 (cột 2). Nếu chỗ đó = 0, đổi hàng với hàng dưới.
* Chia hàng cho chính phần tử pivot → pivot = 1.
* Xoá phần tử bên dưới và bên trên pivot → về 0.

Làm tiếp cho cột 3, cột 4,… cho đến khi đạt RREF.

---

## ⚙️ Cách “nghĩ ra số nhân” – Mẹo vàng

**Giả sử ta đang muốn xoá phần tử ở vị trí (i, j):**

* pivot nằm ở hàng p, cùng cột j.
* Giá trị hiện tại của pivot là (a_{pj}), và giá trị ở hàng i là (a_{ij}).

Ta muốn:
[
a_{ij} + k a_{pj} = 0 \Rightarrow k = -\frac{a_{ij}}{a_{pj}}
]
→ **Đây là con số để nhân vào hàng pivot trước khi cộng vào hàng i.**

Ví dụ:

* Pivot = 1, phần tử dưới = -3 → (k = -(-3)/1 = 3).
  (nghĩa là: *cộng 3 × hàng pivot vào hàng đó*)
* Pivot = 2, phần tử dưới = 6 → (k = -6/2 = -3).
  (nghĩa là: *trừ 3 × hàng pivot*)

**👉 Công thức nhớ nhanh:**

> "Muốn xoá phần tử x bằng pivot y → nhân hàng pivot với (−x/y) và cộng vào hàng đó."

---

## 🧩 Khi nào nên đổi hàng?

* Khi pivot hiện tại = 0 → bắt buộc.
* Hoặc khi pivot quá “xấu” (phân số khó chịu), bạn có thể đổi hàng để lấy pivot gọn hơn.
  (Ví dụ chọn pivot = 1 hoặc -1 để dễ tính.)

---

## 🔁 Khi nào nên chia hàng?

* Khi bạn muốn pivot = 1.
* Thường chia **sau khi đã xoá các phần tử bên dưới**, để tránh làm rối số.
* Nhưng nếu pivot ban đầu là số đẹp (2, -1, 3) thì chia sớm cũng ổn.

---

## 🧩 Tổng hợp trình tự “chuẩn bài thi”

> **Mục tiêu:** đưa ma trận về RREF bằng thao tác tối giản, sạch đẹp.

1️⃣ Tìm cột pivot đầu tiên (cột chứa phần tử ≠ 0, càng trái càng tốt)
2️⃣ Đưa pivot lên đầu (đổi hàng nếu cần)
3️⃣ Chia hàng pivot cho chính nó để pivot = 1
4️⃣ Xoá các phần tử dưới pivot (về 0)
5️⃣ Lặp lại cho cột kế tiếp (bắt đầu từ hàng tiếp theo)
6️⃣ Khi tất cả pivot xong → quay lại xoá phần tử *bên trên pivot*
7️⃣ Kết quả cuối: mỗi pivot = 1, các cột pivot có 0 ở trên và dưới nó.

---

## 🎓 Bài luyện “rèn phản xạ”

Để bạn hiểu thật sâu cách “nghĩ ra số nhân”, hãy tự làm 2 bài này (rất kinh điển):

### Bài 1

[
\begin{bmatrix}
2 & 4 & -2 \
-1 & -2 & 1 \
1 & 2 & -1
\end{bmatrix}
]

→ Hãy tự làm row reduction và ghi lại **vì sao chọn số nhân mỗi lần**.
→ Khi xong, bạn sẽ thấy mọi bước đều chỉ là *“làm sao để biến phần tử này thành 0”*.

### Bài 2

[
\begin{bmatrix}
1 & 2 & -1 & 3 \
2 & 4 & 1 & 7 \
-1 & -2 & 2 & -1
\end{bmatrix}
]

→ Đây là bài augmented matrix (giải hệ).
→ Hãy đi đến RREF và viết ra nghiệm tổng quát.
