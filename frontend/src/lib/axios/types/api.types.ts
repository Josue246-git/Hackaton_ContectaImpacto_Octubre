
export interface Mail {
    to: string
    subject: string
    body: string
    html?: string
}

export interface ApiResponse<T> {
    data: T
    message: string
    success: boolean
}