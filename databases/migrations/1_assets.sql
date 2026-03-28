CREATE TABLE assets (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    organization_id BIGINT UNSIGNED NOT NULL,
    holder_ref_id BIGINT UNSIGNED NULL,
    holder_ref_name VARCHAR(100) NULL,

    code VARCHAR(100) NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT NULL,

    status VARCHAR(50) DEFAULT 'active',
    ownership_type VARCHAR(50) DEFAULT 'owned', -- owned, external
    latitute VARCHAR(255) NULL,
    longitude VARCHAR(255) NULL,

    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,

    CONSTRAINT fk_assets_organization_id
        FOREIGN KEY (organization_id) REFERENCES organizations(id)
        ON DELETE CASCADE,

    INDEX idx_assets_org (organization_id)
);

CREATE TABLE asset_movements (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    asset_id BIGINT UNSIGNED NOT NULL,

    to_ref_id BIGINT UNSIGNED NULL,
    to_ref_name VARCHAR(100) NULL,
    from_ref_id BIGINT UNSIGNED NULL,
    from_ref_name VARCHAR(100) NULL,

    description TEXT NULL,

    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,

    CONSTRAINT fk_asset_movements_asset
        FOREIGN KEY (asset_id) REFERENCES assets(id)
        ON DELETE CASCADE
);