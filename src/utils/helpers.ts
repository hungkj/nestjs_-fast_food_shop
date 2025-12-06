
export function vietnameseToSlug(input: string): string {
    // Đầu tiên, chuyển tất cả thành chữ thường
    let slug = input.toLowerCase();

    // Loại bỏ dấu tiếng Việt và thay thế chúng bằng ký tự không dấu
    slug = slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // Thay thế tất cả ký tự không phải chữ cái hoặc số bằng dấu gạch nối (-)
    slug = slug.replace(/[^a-z0-9\s-]/g, "");

    // Thay thế khoảng trắng bằng dấu gạch nối
    slug = slug.replace(/\s+/g, "-");

    // Loại bỏ các dấu gạch nối thừa ở đầu và cuối chuỗi
    slug = slug.replace(/^-+|-+$/g, "");

    return slug;
}