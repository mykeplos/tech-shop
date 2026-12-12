/** Error carrying an HTTP status and a message that is safe to show to clients. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly publicMessage: string,
  ) {
    super(publicMessage)
  }
}
