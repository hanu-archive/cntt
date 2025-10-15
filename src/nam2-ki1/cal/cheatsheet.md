## 🎯 **LINEAR ALGEBRA – CHEAT SHEET (for Exam Review)**

*(Dựa theo David C. Lay – 6th Edition, Ch.1–4)*

---

## 🧮 1️⃣ LINEAR EQUATIONS & ROW REDUCTION

**Hệ phương trình tuyến tính:**
\\[
A\mathbf{x} = \mathbf{b}
\\]

*   **Dạng tổng quát:**
    \\[
    \begin{cases}
    a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n = b_1 \\
    \vdots \\
    a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n = b_m
    \end{cases}
    \\]

**Ba phép biến đổi hàng cơ bản:**

1.  Đổi chỗ hai hàng
2.  Nhân một hàng với hằng \\( \neq 0 \\)
3.  Cộng bội của một hàng vào hàng khác

**Echelon Form (EF):**

*   Tất cả phần tử dưới pivot \\( = 0 \\)
*   Pivot của hàng dưới nằm **bên phải** pivot của hàng trên
*   Hàng zero ở dưới cùng

**Reduced Echelon Form (RREF):**

*   Pivot \\( = 1 \\)
*   Mỗi pivot là phần tử duy nhất \\( \neq 0 \\) trong cột đó

**Dạng nghiệm:**

*   **Có nghiệm duy nhất:** mỗi biến cơ bản có pivot
*   **Vô nghiệm:** có hàng \\( [0 \ 0 \ \dots \ 0 \ | \ b\neq0] \\)
*   **Vô số nghiệm:** có biến tự do (free variable)

---

## 🧊 2️⃣ MATRIX ALGEBRA & INVERSE

**Phép toán cơ bản:**

*   Cộng: \\( (A + B)_{ij} = a_{ij} + b_{ij} \\)
*   Nhân vô hướng: \\( (kA)_{ij} = k a_{ij} \\)
*   Nhân ma trận: \\( (AB)_{ij} = \sum_k a_{ik} b_{kj} \\)
*   Chuyển vị: \\( (A^T)_{ij} = a_{ji} \\)

**Ma trận nghịch đảo:**
\\[
A^{-1}A = I = AA^{-1}
\\]
**Điều kiện:** chỉ tồn tại nếu \\( \det(A) \neq 0 \\)

**Tính \\( (A^{-1}) \\):**
\\[
[A | I] \xrightarrow{\text{row reduction}} [I | A^{-1}]
\\]

**Tính chất:**

*   \\( (AB)^{-1} = B^{-1}A^{-1} \\)
*   \\( (A^T)^{-1} = (A^{-1})^T \\)

**Dạng bài thi:**

*   “Find inverse using row reduction.”
*   “Show A is invertible \\( \Leftrightarrow \det(A) \neq 0 \\).”

---

## 📐 3️⃣ DETERMINANTS

**Cách tính (2×2):**
\\[
\det(A) = a_{11}a_{22} - a_{12}a_{21}
\\]

**Cách tính (n×n):**

*   **Laplace expansion theo hàng hoặc cột:**
    \\[
    \det(A) = \sum_j (-1)^{i+j} a_{ij} \det(A_{ij})
    \\]
    (với \\( A_{ij} \\) là ma trận con khi bỏ hàng i, cột j)

**Tính chất quan trọng:**

1.  \\( \det(A^T) = \det(A) \\)
2.  Nếu hoán vị hai hàng \\( \to \\) đổi dấu det
3.  Nhân 1 hàng với \\( k \to \\) det nhân \\( k \\)
4.  Nếu 2 hàng tỉ lệ \\( \to \\) det \\( = 0 \\)
5.  \\( \det(AB) = \det(A)\det(B) \\)
6.  Nếu \\( A \\) khả nghịch, \\( \det(A^{-1}) = 1/\det(A) \\)

**Ứng dụng:**

*   \\( A \\) khả nghịch \\( \Leftrightarrow \det(A) \neq 0 \\)

---

## 🧭 4️⃣ VECTOR SPACES & SUBSPACES

**Định nghĩa:**
Một *vector space* là tập \\( V \\) gồm các vector, đóng dưới:

*   Cộng: \\( u+v \in V \\)
*   Nhân vô hướng: \\( cu \in V \\)

**Subspace:** tập con \\( W \subseteq V \\) là *subspace* nếu:

1.  \\( 0 \in W \\)
2.  \\( u, v \in W \Rightarrow u+v \in W \\)
3.  \\( u \in W, c \in \mathbb{R} \Rightarrow cu \in W \\)

**Các không gian con quan trọng của ma trận \\( A \\):**

*   **Column space:** \\( \text{Col}(A) = \text{span}\{ \text{columns of } A \} \\)
*   **Null space:** \\( \text{Nul}(A) = \{ \mathbf{x} | A\mathbf{x}=\mathbf{0} \} \\)
*   **Row space:** \\( \text{Row}(A) = \text{span}\{\text{rows of } A\} \\)

---

## 🧠 5️⃣ LINEAR INDEPENDENCE – BASIS – DIMENSION

**Linear independence:**
Các vector \\( \mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n \\) *độc lập tuyến tính* nếu
\\[
c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_n\mathbf{v}_n = \mathbf{0} \Rightarrow c_1 = c_2 = \cdots = c_n = 0
\\]
Nếu tồn tại nghiệm khác \\( 0 \Rightarrow \\) *phụ thuộc tuyến tính*.

**Basis:**
Một tập vector vừa **span** toàn bộ không gian, vừa **độc lập tuyến tính**.

**Dimension:**
Số lượng vector trong một basis.

**Rank & Nullity:**

*   Rank(A) \\( = \dim(\text{Col}(A)) \\)
*   Nullity(A) \\( = \dim(\text{Nul}(A)) \\)
*   **Rank-Nullity Theorem:**
    \\[
    \text{rank}(A) + \text{nullity}(A) = \text{number of columns of } A
    \\]

---

## 🧾 6️⃣ DẠNG BÀI ÔN THI PHỔ BIẾN

| Dạng bài                     | Gợi ý giải nhanh                                  |         |      |
| :--------------------------- | :------------------------------------------------ | :------ | :--- |
| Giải hệ phương trình         | Dùng row reduction \\( \to \\) RREF                  |         |      |
| Kiểm tra số nghiệm           | Dựa vào pivot và hàng toàn \\( 0 \\)                |         |      |
| Tính nghịch đảo              | Dùng \\[A                                          \| I\\] \\( \to \\) \\[I \| A^{-1}\\] |
| Tính định thức               | Sử dụng row ops hoặc cofactor expansion           |         |      |
| Kiểm tra subspace            | Ba điều kiện (\\( 0 \\), đóng cộng, đóng nhân)      |         |      |
| Tìm basis cho Col(A), Nul(A) | Dùng RREF, lấy cột pivot / nghiệm tự do           |         |      |
| Xác định độc lập tuyến tính  | Giải \\( A\mathbf{x}=\mathbf{0} \\), nếu chỉ nghiệm \\( 0 \to \\) độc lập |         |      |
| Tính rank, nullity           | rank \\( = \\) pivot count, nullity \\( = \\) free variable count |         |      |

---

## 💡 7️⃣ MẸO ÔN THI NHANH

*   **Luôn bắt đầu bằng kiểm tra \\( \det(A) \\) ** nếu bài yêu cầu nghịch đảo.
*   **Ghi rõ từng bước row reduction**, tránh nhảy bước — giám khảo thường chấm theo quá trình.
*   **Pivot \\( \Leftrightarrow \\) leading 1** trong RREF, **Free variable \\( \Leftrightarrow \\) không có pivot.**
*   Với không gian vectơ:
    “span”, “basis”, “dimension” luôn đi cùng nhau \\( \to \\) hãy tóm lại bằng sơ đồ:

    ```
    span → tạo ra không gian
    basis → tập sinh tối giản
    dimension → số chiều (số vector trong basis)
    ```