## Nguyên tắc học mỗi ngày (2 giờ)

*   0–10 phút: chuẩn bị (mục tiêu ngày + mở sách)
*   50 phút: Học lý thuyết trọng tâm — đọc Rosen + ghi chú (tập trung công thức, định nghĩa)
*   40 phút: Ví dụ mẫu có lời giải (bước từng bước — chú ý cách viết lời chứng minh)
*   20 phút: Làm bài tập luyện (tự làm), - 10 phút: rà soát + ghi lỗi sai / ghi flashcard cho công thức/định nghĩa

---

## Ngày 1 — Statements & Propositions + Logical equivalences (2h)

**Mục tiêu:** Hiểu cặp mệnh đề, liên kết logic, phủ định, phép toán trên mệnh đề, bảng chân trị, các đẳng thức logic quan trọng, chuyển đổi biểu thức chứa \\( \to \\), \\( \leftrightarrow \\), \\( \land \\), \\( \lor \\), \\( \neg \\).

**Lý thuyết cần nắm**

*   Định nghĩa: proposition, compound proposition, connective (\\( \neg \\), \\( \land \\), \\( \lor \\), \\( \to \\), \\( \leftrightarrow \\)).
*   Tương đương logic: De Morgan, distributive, associative, commutative, implication equivalence: \\( p\to q \equiv \neg p \lor q \\).
*   Cách dùng bảng chân trị để chứng minh 2 công thức tương đương.

**Ví dụ mẫu (giải ngắn):**
Chứng minh \\( ((p\to q)\lor(p\to r)) \\) tương đương với \\( (p\to(q\lor r)) \\).

Lời giải tóm tắt (biến đổi đại số logic):
\\[
(p\to q)\lor(p\to r) \equiv (\neg p\lor q)\lor(\neg p\lor r) \\
\equiv \neg p \lor (q\lor r) \equiv p\to (q\lor r).
\\]

**Bài luyện (tự làm 15–20 phút):**

1.  Chứng minh bằng bảng chân trị: \\( ((p\land (p\to q))\to q) \\) là một tautology.
2.  Biến đổi: \\( (\neg (p\lor (q\land r))) \\) thành dạng rút gọn (D. Morgan).
3.  Viết lại \\( ((p\to q)\land(\neg q)) \\) theo dạng không chứa \\( \to \\).

**Mẹo thi:** Khi thấy \\( \to \\), thay luôn bằng \\( \neg p \lor q \\); khi cần đối chứng sự tương đương, dùng bảng chân trị cho 3–4 biến, nhưng nếu nhiều biến hãy dùng biến đổi đại số logic.

---

## Ngày 2 — Quantifiers (\\( \exists \\), \\( \forall \\)) & Translating statements (2h)

**Mục tiêu:** Dịch câu tiếng Anh ⇄ công thức chứa biến, hiểu phủ định của quantifier, scope của quantifier, ambiguitiy trong ngoặc.

**Lý thuyết cần nắm**

*   \\( \forall x P(x) \\), \\( \exists x P(x) \\); phủ định: \\( \neg(\forall xP(x)) \equiv \exists x \neg P(x) \\), \\( \neg(\exists xP(x)) \equiv \forall x \neg P(x) \\).
*   Thứ tự quantifiers quan trọng: \\( \forall x\exists y \neq \exists y\forall x \\).
*   Cách dịch chính xác và xử lý ngoặc.

**Ví dụ dịch (theo yêu cầu mẫu của bạn):**
Với \\( P(x) \\): “x biết tiếng Nga”, \\( Q(x) \\): “x biết C++”, domain là tất cả HS trong trường:

a. “There is a student … who can speak Russian and who knows C++.”
→ \\( \exists x, (P(x)\land Q(x)). \\)

b. “There is a student … who can speak Russian but who does not know C++.”
→ \\( \exists x, (P(x)\land \neg Q(x)). \\)

c. “Every student … either can speak Russian or knows C++.”
→ \\( \forall x, (P(x)\lor Q(x)). \\)

d. “No student … can speak Russian or knows C++.”
→ Có hai cách viết tương đương: \\( \neg \exists x, (P(x)\lor Q(x)) \\) hoặc \\( \forall x,(\neg P(x)\land \neg Q(x)). \\)

**Ví dụ dịch sang tiếng Anh (printer predicates):**

*   \\( F(p) \\): “Printer p out of service”, \\( B(p) \\): “Printer p busy”, \\( L(j) \\): “job j lost”, \\( Q(j) \\): “job j queued”.

a. \\( \big(\exists p,(F(p)\land B(p))\big)\to \exists j,L(j) \\)
→ “If there exists a printer that is both out of service and busy, then there exists a print job that is lost.”

b. \\( (\forall p,B(p))\to \exists j,Q(j) \\)
→ “If every printer is busy, then there exists at least one print job that is queued.”

c. \\( \big(\exists j,(Q(j)\land L(j))\big)\to \exists p,F(p) \\)
→ “If there exists a job that is both queued and lost, then there exists a printer that is out of service.”

d. \\( (\forall p,B(p)\land\forall j,Q(j))\to\exists j,L(j) \\)
→ “If all printers are busy and all jobs are queued, then there exists at least one lost job.”

**Bài luyện:**

1.  Viết công thức cho “Có đúng một học sinh biết cả Nga và C++.” (Dùng \\( \exists! \\) hoặc \\( \exists \\) với điều kiện độc nhất).
2.  Phủ định câu \\( c \\) ở trên: viết công thức phủ định và dịch sang tiếng Anh.

**Mẹo thi:** Luôn chú ý thứ tự quantifier; đọc kỹ xem câu hỏi nói “every” hay “there exists”. Viết rõ phạm vi quantifier (parentheses) khi cần.

---

## Ngày 3 — Methods of Proofs (Direct, Contraposition, Contradiction, Cases) (2h)

**Mục tiêu:** Biết lựa chọn cách chứng minh phù hợp và trình bày chuẩn (mở đầu, giả thiết, cần chứng minh, bước logic, kết luận).

**Lý thuyết cần nắm**

*   Direct proof: từ giả thiết suy ra kết luận trực tiếp.
*   Contraposition: chứng minh \\( (p\to q) \\) bằng cách chứng minh \\( (\neg q \to \neg p) \\).
*   Contradiction: giả sử phủ định kết luận và suy ra mâu thuẫn.
*   Proof by cases: chia các trường hợp exhaustive.

**Ví dụ mẫu 1 (direct/contradiction):**
“Prove there is no positive integer \\( n \\) such that \\( n^2 + n^3 = 100. \\)”

Giải (dạng trực quan + chính tắc):
\\( n^2+n^3 = n^2(1+n)=100. \\) Vì \\( n\ge1 \\), hàm \\( f(n)=n^2(1+n) \\) tăng với \\( n \\). Kiểm tra \\( n=4 \\): \\( f(4)=16\cdot5=80<100 \\). \\( n=5 \\): \\( 25\cdot6=150>100 \\). Vì \\( f \\) tăng nên không tồn tại \\( n\in\mathbb{Z}^+ \\) với \\( f(n)=100 \\). (Hoặc làm bảng kiểm tra các ước của 100 nếu muốn chặt chẽ: chỉ có các n sao cho \\( n^2 \\) chia 100 \\( \Rightarrow n =1,2,5,10 \\) ; thử từng n đều không thỏa.)

**Ví dụ mẫu 2 (contradiction):**
“Prove: If \\( x^3 \\) is irrational and \\( x\ge0 \\) then \\( \sqrt{x} \\) is irrational.”
Hướng: chứng minh bằng phản chứng: giả sử \\( \sqrt{x} \\) hữu tỉ \\( \Rightarrow \sqrt{x}=a/b \Rightarrow x=(a/b)^2 \Rightarrow x^3=(a/b)^6 \\) là hữu tỉ \\( \to \\) mâu thuẫn. Vậy \\( \sqrt{x} \\) vô tỉ.

**Bài luyện (chọn 2–3):**

1.  Chứng minh: “Nếu \\( n \\) nguyên tố chia \\( ab \\), thì \\( n \\) chia \\( a \\) hoặc \\( n \\) chia \\( b. \\)” (dùng tính chất nguyên tố)
2.  Chứng minh: “Số căn bậc hai của \\( 2 \\) là vô tỉ” (phản chứng).
3.  Dạng bài: chứng minh \\( 2^n > n^2 \\) cho mọi \\( n \\) lớn hơn 5 (có thể dùng induction vào ngày 4).

**Mẹo thi:** Nếu mệnh đề dạng “If … then …” mà q khó xử lý, thử phủ định q và chứng minh \\( \neg q \Rightarrow \neg p \\) (contraposition). Dạng “vô tồn tại” dùng phản chứng kiểm tra mâu thuẫn.

---

## Ngày 4 — Mathematical Induction & Strong Induction (2h)

**Mục tiêu:** Nắm rõ induction cơ bản và induction mạnh, biết cấu trúc bài chứng: base case, inductive hypothesis, inductive step.

**Lý thuyết cần nắm**

*   Induction tiêu chuẩn: chứng minh \\( P(1) \\) (hoặc \\( P(0) \\)), giả sử \\( P(k) \\) \\( \Rightarrow \\) chứng \\( P(k+1) \\).
*   Induction mạnh: giả sử \\( P(1),\dots,P(k) \\) để chứng \\( P(k+1) \\) — dùng khi \\( k+1 \\) phụ thuộc trên nhiều tiền đề.
*   Kỹ thuật biến đổi bất đẳng thức trong bước inductive.

**Ví dụ mẫu (induction):**
Chứng minh \\( (1+2+\dots + n = \frac{n(n+1)}{2}) \\).
Base: \\( n=1 \\) đúng. Giả sử đúng cho \\( n=k \\). Khi đó
\\[
1+\dots +k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2}.
\\]
Vậy đúng cho \\( k+1 \\).

**Bài luyện (3 bài):**

1.  Dùng induction chứng minh với mọi \\( n\ge1 \\): \\( 2^n > n \\).
2.  Dùng induction mạnh để chứng: mọi số nguyên \\( n\ge2 \\) có thể phân tích thành tích các số nguyên tố. (yêu cầu ý tưởng cơ bản chứng \\( P(k) \\) \\( \to \\) \\( P(k+1) \\) có hai trường hợp).
3.  Chứng minh: \\( 1^3 + 2^3 + \dots + n^3 = \left(\frac{n(n+1)}{2}\right)^2 \\).

**Mẹo thi:** Viết rõ base case; với induction mạnh, nói rõ tại sao cần giả thuyết mạnh hơn (ví dụ \\( k+1 \\) phụ thuộc nhiều hơn 1 giá trị trước đó).

---

## Ngày 5 — Set Theory, Operations, Functions (2h)

**Mục tiêu:** Nắm định nghĩa tập hợp, các toán tử (\\( \cup \\), \\( \cap \\), , \\( \subseteq \\)), hàm (injective, surjective, bijective), nghịch đảo hàm, ảnh \\( f(A) \\), nguyên nguyên ảnh (\\( f^{-1}(A) \\)).

**Lý thuyết cần nắm**

*   Định nghĩa \\( f(A) = \{f(x): x\in A\} \\); \\( f^{-1}(B)=\{x: f(x)\in B\} \\).
*   Cách chứng tính injective/surjective: dùng định nghĩa (chứng minh hoặc phản chứng).
*   Inverse function tồn tại khi và chỉ khi f là bijection.

**Ví dụ mẫu 1 (hàm ảnh/nguyên ảnh):**
Cho \\( f:\mathbb{R}\to\mathbb{R},\ f(x)=x^2+3x-4 \\) và \\( A=\{0,-6\} \\). Tìm \\( f(A) \\) và \\( f^{-1}(A) \\).

*   \\( f(0) = -4 \\). \\( f(-6)=36 -18 -4 =14. \\) \\( \to f(A)=\{-4,14\}. \\)
*   \\( f^{-1}(A)=\{x: f(x)=0 \text{ or } f(x)=-6\}. \\)
    *   Giải \\( x^2+3x-4=0 \to (x+4)(x-1)=0 \to x=-4,1 \\).
    *   Giải \\( x^2+3x-4=-6 \to x^2+3x+2=0 \to (x+1)(x+2)=0 \to x=-1,-2 \\).
    \\( \to f^{-1}(A)=\{-4,1,-1,-2\}. \\)

**Ví dụ mẫu 2 (injective/surjective):**
\\( f:\mathbb{N}\to\mathbb{N},\ f(x)=2x+1. \\)

*   Injective? Nếu \\( 2x_1+1=2x_2+1 \Rightarrow x_1=x_2 \\). Vậy injective: có.
*   Surjective? Không: giá trị f(x) luôn lẻ, nên không thể đạt các số chẵn \\( \Rightarrow \\) không surjective. Vậy không bijection.

**Bài luyện:**

1.  Cho \\( f(x)=x^3-x \\). Tìm \\( a,b \\) nếu \\( f^{-1}(a)=\{0,-1,b\} \\). (ý tưởng: f(0)=0, f(-1)=-1+1=0?? check: f(-1)= -1 - (-1) =? careful: compute \\( f(x)=x^3 - x \\). f(0)=0, f(-1)= -1 +1 =0, f(1)=1 -1=0 \\( \to \\) so 0 preimage is \\( \{-1,0,1\} \\). Thus maybe a=0 and b=1. )
    \\( \to \\) Kết luận: nếu \\( f^{-1}(a)=\{0,-1,b\} \\) thì a = 0 và b = 1. (đi kèm cách tính: giải \\( f(x)=a \\) và suy ra các nghiệm).

2.  Chứng minh hoặc bác \\( f(x)=x^2 \\) là injection trên domain \\( \mathbb{R} \\). (Không; vì f(1)=f(-1). Nhưng trên domain \\( [0,\infty) \\) thì có).

**Mẹo thi:** Khi yêu cầu tìm \\( f^{-1}(A) \\) nhớ xét tất cả nghiệm. Khi chứng injective, dùng định nghĩa hoặc lấy \\( f(x1)=f(x2) \\) rút ra \\( x1=x2 \\); surjective: cho y bất kỳ, tìm x sao cho \\( f(x)=y \\) — nếu không tìm được với một y thì không surjective.

---

## Ngày 6 — Groups, Rings, Fields (tổng quan) & Modular Arithmetic (2h)

**Mục tiêu:** Hiểu khái quát cấu trúc đại số (định nghĩa nhóm,nhóm Abel, ring, field), vận dụng số học mô-đun: phép nhân nghịch đảo modulo, Euclidean algorithm, extended Euclidean algorithm cho nghịch đảo modulo, giải phương trình đồng dư.

**Lý thuyết cần nắm**

*   Nhóm: tập G với phép \\( * \\) có tính đóng, associative, phần tử đơn vị e, phần tử nghịch đảo. Abelian nếu commutative.
*   Ring: tập với hai phép \\( + \\), \\( \cdot \\); Field: ring có mọi phần tử \\( \neq0 \\) có nghịch đảo nhân. (hiểu khái niệm, ít bài tính chứng minh chuyên sâu trong lộ trình này)
*   Modular arithmetic: \\( a\equiv b \pmod m \\). Nghịch đảo \\( a^{-1} \\) tồn tại mod m iff gcd(a,m)=1. Tìm nghịch đảo bằng Extended Euclidean Algorithm.

**Ví dụ mẫu (Extended Euclid):**

1.  Giải \\( 13x \equiv 1 \pmod{29} \\).

Tìm nghịch đảo của 13 modulo 29. Ta làm Euclid:
\\[
29 = 2\cdot13 + 3 \\
13 = 4\cdot3 + 1 \\
1 = 13 - 4\cdot3 = 13 - 4(29 - 2\cdot13) = 9\cdot13 - 4\cdot29
\\]
\\( 9\cdot13 \equiv 1 \pmod{29} \\). Vậy \\( x \equiv 9 \\).

2.  Giải \\( 134x \equiv 1 \pmod{467} \\) (ví dụ bạn hay gặp). Mình tính Extended Euclid:
\\[
467 = 3\cdot134 + 65 \\
134 = 2\cdot65 + 4 \\
65 = 16\cdot4 + 1 \\
\text{back substitute:} \\
1 = 65 - 16\cdot4 \\
4 = 134 - 2\cdot65 \to 1 = 65 - 16(134 - 2\cdot65) = 33\cdot65 - 16\cdot134 \\
65 = 467 - 3\cdot134 \to 1 = 33(467 - 3\cdot134) - 16\cdot134 = 33\cdot467 - 115\cdot134.
\\]
Do đó \\( (-115\cdot134 + 33\cdot467 = 1) \Rightarrow \\) modulo 467, \\( (-115\cdot134 \equiv 1) \\). \\( (-115 \bmod 467 = 467-115 = 352) \\). Vậy \\( x \equiv 352 \pmod{467} \\). (Kiểm tra: \\( (134\cdot352 \bmod 467 = 1). \\))

**Bài luyện số học (3 bài):**

1.  Tìm \\( x \\) sao cho \\( 17x \equiv 1 \pmod{312} \\) (kiểm tra gcd; nếu gcd \\( \neq1 \\) thì vô nghiệm).
2.  Giải hệ đồng dư bằng CRT (nếu biết): ví dụ \\( x\equiv 2\pmod3,\ x\equiv 3\pmod5 \\).
3.  Tìm inverse của 25 mod 77 nếu tồn tại.

**Mẹo thi:** Trước khi giải nghịch đảo luôn kiểm tra gcd(a,m). Viết bước Euclid đầy đủ (chia lấy dư), sau đó back-substitute cẩn thận; nhớ rút mod cuối cùng.

---

## Ngày 7 — Tổng ôn + Mock test 2 giờ (2h)

**Mục tiêu:** Làm 1 bài kiểm tra mô phỏng (khoảng 60–80 phút) gồm cả trắc nghiệm + tự luận, sau đó dành thời gian sửa lỗi và ôn flashcards.

**Đề mock (gợi ý cấu trúc ~60–75 phút làm, 30–45 phút sửa):**

1.  (Logic, 10 điểm) Chứng minh \\( ((p\land (p\to q))\to q) \\) là tautology. (bảng chân trị hoặc biến đổi).
2.  (Quantifiers, 10 điểm) Viết các câu sau dưới dạng công thức: “Mọi thành viên lớp đều biết một trong hai ngôn ngữ C++ hoặc Python” + viết phủ định của nó.
3.  (Proofs, 15 điểm) Chứng minh rằng không tồn tại số nguyên dương \\( n \\) sao cho \\( n^2+n^3=100 \\). (chứng minh chặt chẽ)
4.  (Induction, 15 điểm) Dùng induction chứng minh \\( 1^3+2^3+\dots+n^3 = \left(\frac{n(n+1)}{2}\right)^2. \\)
5.  (Sets & Functions, 15 điểm) Cho \\( f(x)=x^2+3x-4 \\). Tìm \\( f(A) \\) và \\( f^{-1}(A) \\) với \\( A=\{0,-6\} \\). Kiểm tra injective/surjective khi domain/codomain là \\( \mathbb{R} \\).
6.  (Modular, 15 điểm) Tìm \\( x \\) sao cho \\( 134x\equiv 1 \pmod{467} \\). (viết full Euclidean algorithm).

**Sau khi làm:** So sánh với đáp án mẫu (nếu muốn mình có thể gửi đáp án chi tiết). Ghi lại những chỗ mất điểm, lập flashcard cho mỗi lỗi.

---

## Chiến lược chung để đạt 9–10

1.  **Hiểu định nghĩa trước khi làm** — các câu hỏi tự luận phần lớn điểm là cách trình bày & đúng định nghĩa (ví dụ trong chứng minh injective, phải bắt đầu bằng “Giả sử f(x1)=f(x2)…”).
2.  **Viết rõ ràng từng bước** — đặc biệt trong proofs: nêu giả thiết, mục tiêu, từng bước logic, kết luận.
3.  **Học các mẫu chứng minh** (một số mẫu chuẩn hay xuất hiện): chứng minh vô tỉ, chứng minh tồn tại bằng cách cho ví dụ, chứng minh duy nhất bằng giả sử hai nghiệm rồi chỉ ra bằng nhau.
4.  **Biết khi nào dùng bảng chân trị, khi nào biến đổi đại số logic** — bảng cho ít biến, biến đổi thuận lợi nếu muốn rút gọn.
5.  **Với modular problems**: luôn kiểm tra gcd; viết Euclid đầy đủ — tuyển giảng viên chấm thích nhìn thấy tiến trình Euclidean.
6.  **Quản lý thời gian trong thi**: làm nhanh trắc nghiệm trước; để câu chứng minh khó cho cuối (nhưng để đủ thời gian cho 1–2 chứng minh trọng điểm).
7.  **Practice old exams**: tập làm đề cũ (nếu có). Mỗi đề làm theo thời gian thật sẽ hữu ích.

## Checklist 1 trang (flashcard) bạn nên in/ghi nhớ trước thi

*   Các tương đương logic quan trọng (De Morgan, implication, distributive).
*   Phủ định của \\( \forall \\), \\( \exists \\); đổi \\( \forall\leftrightarrow\exists \\).
*   Cấu trúc chuẩn cho các loại proofs (direct, contra, contradiction, cases, induction).
*   Steps của Extended Euclidean Algorithm (chia dư \\( \to \\) back-substitute).
*   Định nghĩa injection/surjection/bijection + cách chứng minh.
*   Công thức tổng quen thuộc (sum of first n, sum of squares, sum of cubes).ection + cách chứng minh.
*   Công thức tổng quen thuộc (sum of first n, sum of squares, sum of cubes).