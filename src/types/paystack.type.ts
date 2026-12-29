export interface VerifyTransactionResponse {
    status: boolean;
    message: string;
    data: TransactionData;
}


export interface TransactionData {
    id: number;
    domain: string;
    status: string;
    reference: string;
    receipt_number: string | null;
    amount: number;
    message: string | null;
    gateway_response: string;
    gateway_response_code: string;
    response_code: string;
    paid_at: string;
    created_at: string;
    channel: string;
    currency: string;
    ip_address: string;
    metadata: {
        referrer: string;
    };
    log: {
        start_time: number;
        time_spent: number;
        attempts: number;
        errors: number;
        success: boolean;
        mobile: boolean;
        input: unknown[];
        history: {
            type: string;
            message: string;
            time: number;
        }[];
    };
    fees: number;
    fees_split: unknown | null;
    authorization: {
        authorization_code: string;
        bin: string;
        last4: string;
        exp_month: string;
        exp_year: string;
        channel: string;
        card_type: string;
        bank: string;
        country_code: string;
        brand: string;
        reusable: boolean;
        signature: string;
        account_name: string | null;
        receiver_bank_account_number: string | null;
        receiver_bank: string | null;
    };
    customer: {
        id: number;
        first_name: string;
        last_name: string;
        email: string;
        customer_code: string;
        phone: string;
        metadata: unknown | null;
        risk_action: string;
        international_format_phone: string | null;
    };
    plan: unknown | null;
    requested_amount: number;
    paidAt: string;
    createdAt: string;
    transaction_date: string;
    order_id: string | null;
    pos_transaction_data: unknown | null;
    source: unknown | null;
    fees_breakdown: unknown | null;
    connect: unknown | null;
    split: Record<string, unknown>;
    plan_object: Record<string, unknown>;
    subaccount: Record<string, unknown>;
}
