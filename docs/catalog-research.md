# Nghiên cứu danh mục ắc quy và hướng thiết kế database

## Nhóm sản phẩm nên hỗ trợ

- Ắc quy ô tô: CMF/SMF, AGM, EFB, dòng Start-Stop, ắc quy nước.
- Ắc quy xe máy: AGM/GEL, ắc quy khô, ắc quy nước, Lithium/LiFePO4 và ion Natri.
- Xe điện, UPS, máy phát điện, xe nâng, hàng hải và lưu trữ năng lượng.
- Máy sạc và phụ kiện lắp đặt.

Các nhóm trên được giữ trong `vehicle_types`; các category mới được seed inactive để không xuất hiện trên storefront trước khi cửa hàng xác nhận có hàng.

## Trường kỹ thuật cần quản lý

Các trường cố định hiện tại vẫn được giữ để tương thích: SKU, slug, điện áp, Ah, CCA, giá bán lẻ, tồn kho và bảo hành. Migration `0005_extensible_catalog.sql` bổ sung:

- kích thước dài/rộng/cao/tổng cao, trọng lượng;
- loại cọc, bố trí cực, chân đế, nhóm vỏ;
- công nghệ (AGM, EFB, CMF, GEL, Lithium...), hỗ trợ Start-Stop, dòng sạc và chỉ báo;
- bảng xe hãng/mẫu và quan hệ tương thích nhiều-nhiều;
- media riêng cho ảnh/video, thứ tự, ảnh chính và alt text;
- lịch sử/nhóm giá retail, wholesale, dealer và promotion;
- thuộc tính động để thêm thông số mới mà không phải ALTER TABLE `products`.

Migration `0006_battery_type_and_condition.sql` bổ sung lookup cho `Bình nước`, `Bình khô`, AGM, GEL, EFB, CMF, SMF, Lithium, LiFePO4, ion Natri và trạng thái `Hàng mới`, `Hàng cũ`, `Hàng tân trang`, `Hàng đã mở hộp`. Sản phẩm cũ có thể lưu thêm phần trăm sức khỏe, ngày kiểm tra và ghi chú tình trạng.

Migration `0007_seed_market_catalog.sql` thêm dữ liệu mẫu có tiền tố SKU `DEMO-` để xem storefront ngay. Migration `0015_brand_catalog_contact_prices.sql` chuyển storefront sang phân loại theo thương hiệu và thêm catalog tham khảo cho Đồng Nai, GS, Rocket, Solite, Europower và Prolite. Các sản phẩm trong migration 0015 có giá `0` để giao diện hiển thị `Liên hệ báo giá`; giá, tồn kho và bảo hành cần được cửa hàng cập nhật trước khi bán. Migration `0016` gắn ảnh demo, còn `0017` chuyển sang ảnh đã cắt chỉ còn bình và hộp sản phẩm.

## Nguồn tham khảo

- [NATCenter](https://natcenter.vn/) — danh mục GS, Đồng Nai, Rocket, Sebang, Varta, Atlas, Delkor và cách hiển thị mẫu 12V/Ah.
- [Ắc quy Thuận Phát](https://acquythuanphat.com/) — nhóm Delkor, Solite, Varta, Bosch, Enimac, Trojan, Saite, Europower, xe điện, máy sạc và phụ kiện.
- [Ắc quy Gia Phát](https://acquygiaphat.vn/) — các mẫu Rocket theo mã bình, điện áp, Ah và nhóm ứng dụng.
- [Ắc quy Vĩnh Thành](https://vinhthanhbattery.com/) — danh mục Prolite theo mã JIS/DIN, AGM/EFB và dung lượng.
- [Ắc quy Thuận Phát — GS](https://acquythuanphat.com/danh-muc-san-pham/ac-quy-gs/) — các mẫu GS theo mã bình và dung lượng.
- [Ắc quy Thuận Phát — Solite](https://acquythuanphat.com/danh-muc-san-pham/ac-quy-solite/) — các mẫu Solite 12V/Ah, DIN và EFB.
- [Ắc quy Thuận Phát — Europower](https://acquythuanphat.com/danh-muc-san-pham/ac-quy-europower/) — các mẫu Europower theo mã bình và dung lượng.
- [Ắc quy Thuận Phát — Đồng Nai](https://acquythuanphat.vn/thuong-hieu/ac-quy-dong-nai/) — các mẫu CMF, N và thông số 12V/Ah.
- [PINACO catalogue](https://pinaco.com/statics/endusers/upload/files/catalogue%202023_FILE%20NH%E1%BA%B8.pdf) — voltage, Ah, kích thước, loại cọc, bố trí cực và chân đế.
- [PINACO shop](https://shop.pinaco.com/collections/ac-quy-kho-mien-bao-duong-dong-nai-agm-efb-extra-cmf-cmf) — các dòng AGM, EFB, Extra CMF và CMF.
- [GS Yuasa technical data](https://www.yuasa.com/media/akeneo_connector/asset_files/L/I/LIT066_Vehicle_Battery_Range_A4_64_Page_26_WEB_2026_5419.pdf) — CCA, terminal, hold-down, layout, cân nặng và kích thước.
- [Ắc quy Vĩnh Hiển](https://acquyvinhhien.com/san-pham.html) — sản phẩm ion Natri xe máy và nhiều mẫu Đồng Nai/Amaron/Rocket.
- [Raijin Lithium](https://raijin.vn/danh-muc/xe-may/) — Lithium xe máy, BMS và tương thích theo hãng xe.

## Nguyên tắc thay đổi sau này

Không xoá các cột cũ trong `products` ngay. Thêm migration mới theo số thứ tự, dùng bảng thuộc tính/fitment/media/giá mở rộng, sau đó chuyển frontend đọc dữ liệu mới theo từng bước. Dữ liệu cũ vẫn chạy được trong thời gian chuyển đổi.
