import type { RequestStatus } from "./interface";

export interface NotificationItem {
    id: string;
    status: RequestStatus;
    text: string;
    createdAt: string;
    isRead: boolean;
}