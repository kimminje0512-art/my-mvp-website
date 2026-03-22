export interface PaymentRequest {
  amount: number;
  orderId: string;
  orderName: string;
  customerName?: string;
  customerEmail?: string;
  customerMobilePhone?: string;
}

export interface PaymentInfo {
  paymentKey: string;
  orderId: string;
  amount: number;
  status:
    | "READY"
    | "IN_PROGRESS"
    | "WAITING_FOR_DEPOSIT"
    | "DONE"
    | "CANCELED"
    | "PARTIAL_CANCELED"
    | "ABORTED"
    | "EXPIRED";
  requestedAt: string;
  approvedAt?: string;
  method: string;
  orderName: string;
  receipt?: { url: string };
}
