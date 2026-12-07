# Qionghanzigo AI Rules

## General

1. Không tự thay đổi database schema nếu chưa được yêu cầu.
2. Không hard-code dữ liệu HSK trong frontend.
3. Nội dung HSK phải lấy từ nguồn đã xác minh.
4. Không tự gắn nhãn OFFICIAL_HSK cho dữ liệu chưa được xác minh.
5. Không tự thêm vocabulary vào OFFICIAL_HSK.
6. Dữ liệu bổ sung phải dùng SUPPLEMENTARY.
7. Dữ liệu người dùng tự thêm phải dùng USER_ADDED.
8. Không commit API key, password hoặc secret.
9. Không sửa file ngoài phạm vi task.
10. Mọi dữ liệu trước khi đưa vào database phải được validation.

## Data

- Hanzi phải được giữ nguyên.
- Pinyin phải được kiểm tra.
- Nghĩa tiếng Việt phải rõ ràng.
- Không duplicate vocabulary.
- Lesson phải có sort_order.
- Vocabulary có thể xuất hiện ở nhiều lesson.
- Grammar phải có pattern và example.

## Development

- Database first.
- Backend second.
- Frontend third.
- AI/ML later.
- Ưu tiên code đơn giản, dễ bảo trì.
