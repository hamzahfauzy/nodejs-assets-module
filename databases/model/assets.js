import { DataTypes } from "#database/database.sequelize.js";

const responseField = {
    id: {},
    organization_id: {},
    organization_name: {
        relation: true,
        searchable: true,
        value: 'organization.name'
    },
    holder_ref_id: {},
    holder_ref_name: {},
    code: {},
    name: {},
    description: {},
    status: {},
    created_at: {},
    updated_at: {},
    deleted_at: {}
}

export default {

    name: 'assets',

    schema: {

        fields: {

            id: {
                type: DataTypes.BIGINT.UNSIGNED,
                primaryKey: true,
                autoIncrement: true
            },

            organization_id: {
                type: DataTypes.BIGINT.UNSIGNED,
                allowNull: false
            },
            
            holder_ref_id: {
                type: DataTypes.BIGINT.UNSIGNED
            },

            holder_ref_name: {
                type: DataTypes.STRING(100)
            },

            code: {
                type: DataTypes.STRING(100)
            },

            name: {
                type: DataTypes.STRING(255),
                allowNull: false
            },

            description: {
                type: DataTypes.TEXT
            },

            status: {
                type: DataTypes.STRING(50),
                defaultValue: 'active'
            },
            
            ownership_type: {
                type: DataTypes.STRING(50),
                defaultValue: 'owned'
            },

            latitute: {
                type: DataTypes.STRING(255)
            },

            longitude: {
                type: DataTypes.STRING(255)
            },

            created_at: {
                type: DataTypes.DATE
            },

            updated_at: {
                type: DataTypes.DATE
            },

            deleted_at: {
                type: DataTypes.DATE
            }

        },

        relations: [
            {
                modelName: 'organizations',
                type: 'belongsTo',
                as: 'organization',
                foreignKey: 'organization_id'
            },
        ],

        options: {
            tableName: 'assets',
            timestamps: true,
            paranoid: true,
            createdAt: 'created_at',
            updatedAt: 'updated_at',
            deletedAt: 'deleted_at'
        }
    },

    permissions: [
        'assets.list',
        'assets.create',
        'assets.update',
        'assets.delete',
        'assets.single'
    ],

    response: {
        list: responseField,
        single: responseField
    }

}