/**
 * SDK はステータスを持つ専用のエラー型を出さないため、文言で見分ける。
 * 認証エラーや 5xx まで拾うと、障害がページ不在に見えてしまう。
 */
export const isNotFoundError = (error: unknown) =>
  error instanceof Error &&
  /^fetch API response status: 404\b/.test(error.message);
