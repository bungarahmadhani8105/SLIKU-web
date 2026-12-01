# Entity Relationship Diagram (ERD): US-24 (Manajemen Akses di Consent Wallet)

```mermaid
erDiagram
    MERCHANT ||--o{ PASSPORT_SHARE_LINK : mengelola_izin_di_wallet
    SLIKU_PASSPORT ||--o{ PASSPORT_SHARE_LINK : memiliki_tautan_berbagi
    PASSPORT_SHARE_LINK ||--o| CONSENT_REVOCATION_LOG : dicabut_melalui

    MERCHANT {
        string merchant_id PK
        string store_name
    }

    SLIKU_PASSPORT {
        string passport_id PK
        string passport_serial_number UK
        string merchant_id FK
    }

    PASSPORT_SHARE_LINK {
        string share_id PK
        string passport_id FK
        string merchant_id FK
        string share_token UK
        string recipient_category
        string recipient_name
        string data_scope
        int duration_days
        string link_status "ACTIVE / EXPIRED / REVOKED"
        int view_count
        timestamp created_at
        timestamp expires_at
        timestamp revoked_at
    }

    CONSENT_REVOCATION_LOG {
        string revocation_id PK
        string share_id FK
        string merchant_id FK
        string revocation_reason
        string ip_address
        timestamp revoked_at
    }
```