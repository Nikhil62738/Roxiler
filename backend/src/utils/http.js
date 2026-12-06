export class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
export function pagination(query) {
  const rawPage=String(query.page??'1'),rawLimit=String(query.limit??'10');
  const pageValue=/^\d+$/.test(rawPage)?Number(rawPage):1,limitValue=/^\d+$/.test(rawLimit)?Number(rawLimit):10;
  const page = Math.min(1000000,Math.max(1,pageValue));
  const limit = Math.min(100, Math.max(1,limitValue));
  return { page, limit, offset: (page - 1) * limit };
}
export function pageResult(rows, total, page, limit) {
  return { data: rows, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
}
