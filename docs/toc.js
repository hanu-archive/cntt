// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded affix "><li class="part-title">Năm 2 - Kì 1</li><li class="chapter-item expanded "><a href="nam2-ki1/cal/index.html"><strong aria-hidden="true">1.</strong> 61FIT2CAL - Toán cao cấp</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="nam2-ki1/cal/cheatsheet.html"><strong aria-hidden="true">1.1.</strong> Cheatsheet</a></li><li class="chapter-item expanded "><a href="nam2-ki1/cal/row-reduction.html"><strong aria-hidden="true">1.2.</strong> Row Reduction</a></li></ol></li><li class="chapter-item expanded "><a href="nam2-ki1/dma.html"><strong aria-hidden="true">2.</strong> 61FIT2DMA - Toán rời rạc</a></li><li class="chapter-item expanded "><div><strong aria-hidden="true">3.</strong> 61FIT2PCO - Nguyên lý Máy tính</div></li><li class="chapter-item expanded "><a href="nam2-ki1/pop.html"><strong aria-hidden="true">4.</strong> 61FIT2POP - Nguyên lý Hệ điều hành</a></li><li class="chapter-item expanded "><div><strong aria-hidden="true">5.</strong> 61FIT2PR1 - Lập trình 1</div></li><li class="chapter-item expanded affix "><li class="part-title">Năm 2 - Kì 2</li><li class="chapter-item expanded "><div><strong aria-hidden="true">6.</strong> 61FIT2CNE - Mạng Máy tính</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">7.</strong> 61FIT2DSA - Cấu trúc Dữ liệu và Giải thuật</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">8.</strong> 61FIT2ESY - Hệ thống nhúng</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">9.</strong> 61FIT2IIS - Nhập môn An toàn Thông tin</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">10.</strong> 61FIT2PR2 - Lập trình 2</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">11.</strong> 61FIT2PRM - Quản lý Dự án</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">12.</strong> 61FIT2PST - Xác suất Thống kê</div></li><li class="chapter-item expanded affix "><li class="part-title">Năm 3 - Kì 1</li><li class="chapter-item expanded "><div><strong aria-hidden="true">13.</strong> 61FIT2AIN - Trí tuệ Nhân tạo</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">14.</strong> 61FIT3CGR - Đồ họa Máy tính</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">15.</strong> 61FIT3DBS - Cơ sở Dữ liệu</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">16.</strong> 61FIT3EBU - Kinh doanh Điện tử</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">17.</strong> 61FIT3ISD - Thiết kế Hệ thống Thông tin</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">18.</strong> 61FIT3MUL - Đa phương tiện</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">19.</strong> 61FIT3NAD - Quản trị mạng</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">20.</strong> 61FIT3NPR - Lập trình mạng</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">21.</strong> 61FIT3SAD - Phân tích Thiết kế Hệ thống</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">22.</strong> 61FIT3SE1 - Công nghệ Phần mềm 1</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">23.</strong> 61FIT3WPR - Lập trình Web</div></li><li class="chapter-item expanded affix "><li class="part-title">Năm 3 - Kì 2</li><li class="chapter-item expanded "><div><strong aria-hidden="true">24.</strong> 61FIT3BDM - Khai phá Dữ liệu lớn</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">25.</strong> 61FIT3DBA - Hệ Quản trị Cơ sở Dữ liệu</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">26.</strong> 61FIT3HCI - Tương tác Người máy</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">27.</strong> 61FIT3IWS - Internet và Dịch vụ Web</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">28.</strong> 61FIT3MPR - Lập trình cho Thiết bị Di động</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">29.</strong> 61FIT3NSE - An ninh mạng</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">30.</strong> 61FIT3REQ - Phân tích Yêu cầu Phần mềm</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">31.</strong> 61FIT3SE2 - Công nghệ Phần mềm 2</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">32.</strong> 61FIT3SQA - Đảm bảo Chất lượng Phần mềm</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">33.</strong> 61FIT4NPE - Đánh giá Hiệu năng Mạng</div></li><li class="chapter-item expanded affix "><li class="part-title">Năm 4 - Kì 1</li><li class="chapter-item expanded "><div><strong aria-hidden="true">34.</strong> 61FIT4SPM - Quản lý Dự án Phần mềm</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">35.</strong> 61FIT3DSY - Hệ thống Phân tán</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">36.</strong> 61FIT3JSD - Phát triển Phần mềm Java</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">37.</strong> 61FIT4EIS - Hệ thống Thông tin Doanh nghiệp</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">38.</strong> 61FIT4IPR - Xử lý ảnh và nhận dạng</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">39.</strong> 61FIT4MLA - Học máy và Ứng dụng</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">40.</strong> 61FIT4WNA - Mạng không dây và Ứng dụng</div></li><li class="chapter-item expanded affix "><li class="part-title">Năm 4 - Kì 2</li><li class="chapter-item expanded "><div><strong aria-hidden="true">41.</strong> 61FIT4ATI - Các chủ đề mới trong Công nghệ thông tin</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">42.</strong> 61FIT4GRP - Khóa luận Tốt nghiệp</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">43.</strong> 61FIT4INT - Thực tập Tốt nghiệp</div></li><li class="chapter-item expanded "><div><strong aria-hidden="true">44.</strong> 61FIT4PIT - Đạo đức Nghề nghiệp trong Ngành Công nghệ Thông tin</div></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString();
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
