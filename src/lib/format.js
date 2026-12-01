export const formatPrice = (price) => (price ?? 0).toLocaleString('vi-VN') + 'đ';

export const formatDate = (d) => (d ? new Date(d).toLocaleString('vi-VN') : '');
